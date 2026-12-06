/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { ConceptsView } from './components/ConceptsView';
import { DynamicVisualLab } from './components/DynamicVisualLab';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FlashcardsView } from './components/FlashcardsView';
import { GlossaryView } from './components/GlossaryView';
import { Header } from './components/Header';
import { IsoGpsVisualLab } from './components/IsoGpsVisualLab';
import { LineByLineView } from './components/LineByLineView';
import { UploadPdfModal } from './components/UploadPdfModal';
import { VideosView } from './components/VideosView';
import { ISO_GPS_SEED_DECK } from './data/isoGpsSeed';
import { auth } from './lib/firebase';
import {
  deleteDeckFromCloud,
  ensureUserProfile,
  saveDeckToCloud,
  saveProgressToCloud,
  signInWithGoogle,
  signOutCloud,
  subscribeUserDecks,
  subscribeUserProgress,
} from './services/firebaseSync';
import type {
  CardMasteryStatus,
  DeckProgress,
  StudyDeck,
  StudySectionTab,
} from './types/study';
import {
  mergeCloudAndLocalDecks,
  mergeCloudAndLocalProgress,
} from './utils/cloudSyncLogic';
import { mergeSeedDeckUpdates } from './utils/lineReader';
import { getRestoredTabScroll, saveTabScroll } from './utils/scrollMemory';
import { computeStudyProgress } from './utils/studyLogic';

const DECKS_STORAGE_KEY = 'axiom_study_decks_v1';
const ACTIVE_DECK_STORAGE_KEY = 'axiom_active_deck_id_v1';
const PROGRESS_STORAGE_KEY = 'axiom_deck_progress_v1';

function loadStoredDecks(): StudyDeck[] {
  try {
    const raw = window.localStorage.getItem(DECKS_STORAGE_KEY);
    if (!raw) return [ISO_GPS_SEED_DECK];
    const parsed = JSON.parse(raw) as StudyDeck[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [ISO_GPS_SEED_DECK];
    }
    return mergeSeedDeckUpdates(parsed, ISO_GPS_SEED_DECK);
  } catch {
    return [ISO_GPS_SEED_DECK];
  }
}

function loadStoredProgress(): Record<string, DeckProgress> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, DeckProgress>) : {};
  } catch {
    return {};
  }
}

function AppContent() {
  const [decks, setDecks] = useState<StudyDeck[]>(loadStoredDecks);
  const [activeDeckId, setActiveDeckId] = useState<string>(() => {
    try {
      return window.localStorage.getItem(ACTIVE_DECK_STORAGE_KEY) || ISO_GPS_SEED_DECK.id;
    } catch {
      return ISO_GPS_SEED_DECK.id;
    }
  });
  const [progressByDeck, setProgressByDeck] = useState<Record<string, DeckProgress>>(
    loadStoredProgress
  );
  const [activeTab, setActiveTab] = useState<StudySectionTab>('concepts');
  const [glossaryJump, setGlossaryJump] = useState<{ word: string; seq: number }>({
    word: '',
    seq: 0,
  });
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Firebase Auth & Cloud Sync state
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [profileReadyUid, setProfileReadyUid] = useState<string | null>(null);
  const [initialSnapshotUid, setInitialSnapshotUid] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const cloudDeckIdsRef = useRef<Set<string>>(new Set());
  const cloudProgressIdsRef = useRef<Set<string>>(new Set());
  const migratedForUidRef = useRef<string | null>(null);
  const decksRef = useRef<StudyDeck[]>(decks);
  const progressRef = useRef<Record<string, DeckProgress>>(progressByDeck);

  decksRef.current = decks;
  progressRef.current = progressByDeck;

  const scrollPositionsRef = useRef<Record<string, number>>({});
  const forcedScrollTopRef = useRef<number | null>(null);

  const activeDeck = useMemo(
    () => decks.find((d) => d.id === activeDeckId) ?? decks[0] ?? ISO_GPS_SEED_DECK,
    [decks, activeDeckId]
  );

  const currentProgress: DeckProgress = useMemo(
    () =>
      progressByDeck[activeDeck.id] ?? {
        understoodConceptIds: [],
        cardMastery: {},
      },
    [progressByDeck, activeDeck.id]
  );

  const studyMetrics = useMemo(
    () =>
      computeStudyProgress(
        activeDeck.concepts.length,
        currentProgress.understoodConceptIds,
        activeDeck.flashcards,
        currentProgress.cardMastery
      ),
    [activeDeck, currentProgress]
  );

  // Persist locally as instant cache / offline fallback
  useEffect(() => {
    try {
      window.localStorage.setItem(DECKS_STORAGE_KEY, JSON.stringify(decks));
    } catch {
      // Ignore storage quota issues
    }
  }, [decks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_DECK_STORAGE_KEY, activeDeck.id);
    } catch {
      // Ignore storage errors
    }
  }, [activeDeck.id]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(progressByDeck)
      );
    } catch {
      // Ignore storage errors
    }
  }, [progressByDeck]);

  // Auth listener & user profile bootstrap
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCloudUser(user);
      setSyncError(null);
      if (!user) {
        setProfileReadyUid(null);
        setInitialSnapshotUid(null);
        migratedForUidRef.current = null;
        cloudDeckIdsRef.current = new Set();
        cloudProgressIdsRef.current = new Set();
        return;
      }

      setIsSyncing(true);
      void ensureUserProfile(user)
        .then(() => {
          setProfileReadyUid(user.uid);
        })
        .catch((err) => {
          setSyncError(
            err instanceof Error ? 'Unable to initialize cloud profile.' : 'Cloud sync error.'
          );
          setIsSyncing(false);
        });
    });

    return unsubscribe;
  }, []);

  // Subscribe to cloud decks & progress only after auth + user profile doc exist
  useEffect(() => {
    if (!profileReadyUid) return;

    const unsubDecks = subscribeUserDecks(
      profileReadyUid,
      (cloudDecks, cloudIds) => {
        cloudDeckIdsRef.current = cloudIds;
        setDecks((prevLocal) =>
          mergeCloudAndLocalDecks(cloudDecks, prevLocal, ISO_GPS_SEED_DECK)
        );
        setInitialSnapshotUid(profileReadyUid);
        setIsSyncing(false);
      },
      () => {
        setSyncError('Could not load saved cloud decks.');
        setIsSyncing(false);
      }
    );

    const unsubProgress = subscribeUserProgress(
      profileReadyUid,
      (cloudProgress, cloudIds) => {
        cloudProgressIdsRef.current = cloudIds;
        setProgressByDeck((prevLocal) =>
          mergeCloudAndLocalProgress(cloudProgress, prevLocal)
        );
      },
      () => {
        setSyncError('Could not load cloud study progress.');
      }
    );

    return () => {
      unsubDecks();
      unsubProgress();
    };
  }, [profileReadyUid]);

  // One-time upload of any browser-local custom decks created before sign-in
  useEffect(() => {
    if (!initialSnapshotUid || migratedForUidRef.current === initialSnapshotUid) {
      return;
    }
    migratedForUidRef.current = initialSnapshotUid;

    const unsyncedDecks = decksRef.current.filter(
      (d) =>
        d.id !== ISO_GPS_SEED_DECK.id && !cloudDeckIdsRef.current.has(d.id)
    );

    const unsyncedProgress = Object.entries(progressRef.current).filter(
      ([deckId, prog]) =>
        !cloudProgressIdsRef.current.has(deckId) &&
        ((prog.understoodConceptIds?.length ?? 0) > 0 ||
          Object.keys(prog.cardMastery ?? {}).length > 0 ||
          (prog.readLineSectionIds?.length ?? 0) > 0)
    );

    if (unsyncedDecks.length === 0 && unsyncedProgress.length === 0) {
      return;
    }

    setIsSyncing(true);
    void Promise.all([
      ...unsyncedDecks.map((deck) => {
        cloudDeckIdsRef.current.add(deck.id);
        return saveDeckToCloud(initialSnapshotUid, deck, false);
      }),
      ...unsyncedProgress.map(([deckId, prog]) => {
        cloudProgressIdsRef.current.add(deckId);
        return saveProgressToCloud(initialSnapshotUid, deckId, prog, false);
      }),
    ])
      .catch(() => {
        setSyncError('Some local items could not be backed up to the cloud.');
      })
      .finally(() => {
        setIsSyncing(false);
      });
  }, [initialSnapshotUid]);

  useLayoutEffect(() => {
    const targetY =
      forcedScrollTopRef.current !== null
        ? forcedScrollTopRef.current
        : getRestoredTabScroll(scrollPositionsRef.current, activeDeck.id, activeTab);
    forcedScrollTopRef.current = null;

    window.scrollTo({ top: targetY, behavior: 'auto' });
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTab, activeDeck.id]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setSyncError(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        // User dismissed popup intentionally
      } else if (msg.includes('popup-blocked')) {
        setSyncError('Pop-up was blocked by your browser. Please allow pop-ups to sign in.');
      } else {
        setSyncError('Google sign-in failed. Please try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setSyncError(null);
    await signOutCloud().catch(() => {
      setSyncError('Unable to sign out right now.');
    });
  };

  const syncProgressUpdate = (deckId: string, nextProgress: DeckProgress) => {
    if (!profileReadyUid) return;
    const existsInCloud = cloudProgressIdsRef.current.has(deckId);
    cloudProgressIdsRef.current.add(deckId);
    void saveProgressToCloud(profileReadyUid, deckId, nextProgress, existsInCloud).catch(
      () => {
        setSyncError('Progress saved locally; cloud sync will retry later.');
      }
    );
  };

  const handleToggleUnderstood = (conceptId: string) => {
    const existing = progressByDeck[activeDeck.id] ?? {
      understoodConceptIds: [],
      cardMastery: {},
      readLineSectionIds: [],
    };
    const exists = existing.understoodConceptIds.includes(conceptId);
    const nextIds = exists
      ? existing.understoodConceptIds.filter((id) => id !== conceptId)
      : [...existing.understoodConceptIds, conceptId];

    const nextProgress: DeckProgress = {
      ...existing,
      understoodConceptIds: nextIds,
    };

    setProgressByDeck((prev) => ({
      ...prev,
      [activeDeck.id]: nextProgress,
    }));
    syncProgressUpdate(activeDeck.id, nextProgress);
  };

  const handleRateCard = (cardId: string, status: CardMasteryStatus) => {
    const existing = progressByDeck[activeDeck.id] ?? {
      understoodConceptIds: [],
      cardMastery: {},
      readLineSectionIds: [],
    };
    const nextProgress: DeckProgress = {
      ...existing,
      cardMastery: {
        ...existing.cardMastery,
        [cardId]: status,
      },
    };

    setProgressByDeck((prev) => ({
      ...prev,
      [activeDeck.id]: nextProgress,
    }));
    syncProgressUpdate(activeDeck.id, nextProgress);
  };

  const handleToggleLineSectionRead = (sectionId: string) => {
    const existing = progressByDeck[activeDeck.id] ?? {
      understoodConceptIds: [],
      cardMastery: {},
      readLineSectionIds: [],
    };
    const prevRead = existing.readLineSectionIds ?? [];
    const exists = prevRead.includes(sectionId);
    const nextRead = exists
      ? prevRead.filter((id) => id !== sectionId)
      : [...prevRead, sectionId];

    const nextProgress: DeckProgress = {
      ...existing,
      readLineSectionIds: nextRead,
    };

    setProgressByDeck((prev) => ({
      ...prev,
      [activeDeck.id]: nextProgress,
    }));
    syncProgressUpdate(activeDeck.id, nextProgress);
  };

  const handleResetFlashcards = () => {
    const existing = progressByDeck[activeDeck.id] ?? {
      understoodConceptIds: [],
      cardMastery: {},
      readLineSectionIds: [],
    };
    const nextProgress: DeckProgress = {
      ...existing,
      cardMastery: {},
    };

    setProgressByDeck((prev) => ({
      ...prev,
      [activeDeck.id]: nextProgress,
    }));
    syncProgressUpdate(activeDeck.id, nextProgress);
  };

  const handleSelectTab = (nextTab: StudySectionTab) => {
    scrollPositionsRef.current = saveTabScroll(
      scrollPositionsRef.current,
      activeDeck.id,
      activeTab,
      window.scrollY
    );
    if (nextTab === activeTab) {
      return;
    }
    setActiveTab(nextTab);
  };

  const handleDeckCreated = (newDeck: StudyDeck) => {
    setDecks((prev) => [newDeck, ...prev.filter((d) => d.id !== newDeck.id)]);
    forcedScrollTopRef.current = 0;
    setActiveDeckId(newDeck.id);
    setActiveTab('concepts');
    setGlossaryJump({ word: '', seq: 0 });

    if (profileReadyUid) {
      const existsInCloud = cloudDeckIdsRef.current.has(newDeck.id);
      cloudDeckIdsRef.current.add(newDeck.id);
      setIsSyncing(true);
      void saveDeckToCloud(profileReadyUid, newDeck, existsInCloud)
        .catch(() => {
          setSyncError('Deck saved locally; cloud upload failed.');
        })
        .finally(() => {
          setIsSyncing(false);
        });
    }
  };

  const handleDeleteDeck = (deckId: string) => {
    if (deckId === ISO_GPS_SEED_DECK.id) return;
    setDecks((prev) => {
      const remaining = prev.filter((d) => d.id !== deckId);
      const nextList = remaining.length > 0 ? remaining : [ISO_GPS_SEED_DECK];
      if (activeDeckId === deckId) {
        setActiveDeckId(nextList[0].id);
      }
      return nextList;
    });

    if (profileReadyUid && cloudDeckIdsRef.current.has(deckId)) {
      cloudDeckIdsRef.current.delete(deckId);
      cloudProgressIdsRef.current.delete(deckId);
      void deleteDeckFromCloud(profileReadyUid, deckId).catch(() => {
        setSyncError('Unable to delete deck from cloud right now.');
      });
    }
  };

  const handleResetSample = () => {
    forcedScrollTopRef.current = 0;
    setActiveDeckId(ISO_GPS_SEED_DECK.id);
    setActiveTab('concepts');
    setGlossaryJump({ word: '', seq: 0 });
  };

  const handleJumpToGlossaryTerm = (termText: string) => {
    scrollPositionsRef.current = saveTabScroll(
      scrollPositionsRef.current,
      activeDeck.id,
      activeTab,
      window.scrollY
    );
    forcedScrollTopRef.current = 0;
    setGlossaryJump((prev) => ({ word: termText, seq: prev.seq + 1 }));
    setActiveTab('glossary');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenUpload={() => setIsUploadOpen(true)}
        cloudUser={
          cloudUser
            ? {
                displayName: cloudUser.displayName || 'Student',
                email: cloudUser.email || '',
                photoURL: cloudUser.photoURL || undefined,
              }
            : null
        }
        isSigningIn={isSigningIn}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div key={activeDeck.id}>
          <div className={activeTab === 'concepts' ? '' : 'hidden'}>
            <ConceptsView
              deck={activeDeck}
              allDecks={decks}
              understoodIds={currentProgress.understoodConceptIds}
              overallPercent={studyMetrics.overallPercent}
              cardsKnown={studyMetrics.cardsKnown}
              seedDeckId={ISO_GPS_SEED_DECK.id}
              cloudSync={{
                signedInEmail: cloudUser?.email ?? null,
                isSyncing: isSigningIn || isSyncing,
                syncError,
                onSignIn: handleSignIn,
                onSignOut: handleSignOut,
              }}
              onSelectDeck={(id) => {
                forcedScrollTopRef.current = 0;
                setActiveDeckId(id);
                setGlossaryJump({ word: '', seq: 0 });
              }}
              onDeleteDeck={handleDeleteDeck}
              onToggleUnderstood={handleToggleUnderstood}
              onNavigateTab={handleSelectTab}
              onJumpToGlossaryTerm={handleJumpToGlossaryTerm}
            />
          </div>

          <div className={activeTab === 'lines' ? '' : 'hidden'}>
            <LineByLineView
              deckTitle={activeDeck.title}
              sourceFileName={activeDeck.sourceFileName}
              sections={activeDeck.lineByLineSections ?? []}
              readSectionIds={currentProgress.readLineSectionIds ?? []}
              onToggleSectionRead={handleToggleLineSectionRead}
              onJumpToWord={handleJumpToGlossaryTerm}
              onOpenUpload={() => setIsUploadOpen(true)}
            />
          </div>

          <div className={activeTab === 'lab' ? '' : 'hidden'}>
            {activeDeck.builtInLabId === 'iso-gps' ? (
              <IsoGpsVisualLab />
            ) : (
              <DynamicVisualLab
                diagrams={activeDeck.dynamicDiagrams ?? []}
                deckTitle={activeDeck.title}
              />
            )}
          </div>

          <div className={activeTab === 'flashcards' ? '' : 'hidden'}>
            <FlashcardsView
              cards={activeDeck.flashcards}
              masteryMap={currentProgress.cardMastery}
              onRateCard={handleRateCard}
              onResetMastery={handleResetFlashcards}
            />
          </div>

          <div className={activeTab === 'glossary' ? '' : 'hidden'}>
            <GlossaryView
              terms={activeDeck.glossary}
              deckTitle={activeDeck.title}
              initialSearch={glossaryJump.word}
              jumpSeq={glossaryJump.seq}
            />
          </div>

          <div className={activeTab === 'videos' ? '' : 'hidden'}>
            <VideosView
              videos={activeDeck.videos}
              deckTitle={activeDeck.title}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Axiom Engineering Study Workbench · Active PDF:{' '}
            <span className="font-mono text-slate-700">
              {activeDeck.sourceFileName}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            className="text-left font-medium text-sky-700 hover:underline sm:text-right"
          >
            Analyze another engineering PDF
          </button>
        </div>
      </footer>

      <UploadPdfModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onDeckCreated={handleDeckCreated}
        onResetSample={handleResetSample}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
