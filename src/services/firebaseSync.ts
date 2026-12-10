import { signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import type { DeckProgress, StudyDeck } from '../types/study';
import {
  prepareDeckForFirestore,
  prepareProgressForFirestore,
  sanitizeFirestoreId,
} from '../utils/cloudSyncLogic';

const inFlightProfileEnsure = new Map<string, Promise<void>>();

export async function signInWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutCloud(): Promise<void> {
  await signOut(auth);
}

export async function ensureUserProfile(user: User): Promise<void> {
  const uid = sanitizeFirestoreId(user.uid);
  const existingPromise = inFlightProfileEnsure.get(uid);
  if (existingPromise) {
    return existingPromise;
  }

  const path = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const task = (async () => {
    try {
      const displayName = (user.displayName || 'Student').slice(0, 120);
      const email = (user.email || '').slice(0, 200);
      const photoURL = user.photoURL ? user.photoURL.slice(0, 500) : undefined;

      await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(userRef);
        if (!snap.exists()) {
          transaction.set(userRef, {
            uid,
            displayName,
            email,
            ...(photoURL ? { photoURL } : {}),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          transaction.update(userRef, {
            displayName,
            email,
            ...(photoURL ? { photoURL } : {}),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      inFlightProfileEnsure.delete(uid);
    }
  })();

  inFlightProfileEnsure.set(uid, task);
  return task;
}

export function subscribeUserDecks(
  uid: string,
  onDecks: (decks: StudyDeck[], cloudDeckIds: Set<string>) => void,
  onSyncError?: (error: unknown) => void
): () => void {
  const cleanUid = sanitizeFirestoreId(uid);
  const collectionPath = `users/${cleanUid}/decks`;
  const q = query(
    collection(db, 'users', cleanUid, 'decks'),
    where('ownerId', '==', cleanUid),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const decks: StudyDeck[] = [];
      const ids = new Set<string>();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        ids.add(docSnap.id);
        decks.push({
          id: data.id || docSnap.id,
          title: data.title,
          domain: data.domain,
          sourceFileName: data.sourceFileName,
          pageCount: data.pageCount,
          readMinutes: data.readMinutes,
          bigPicture: data.bigPicture,
          pillars: data.pillars ?? [],
          concepts: data.concepts ?? [],
          flashcards: data.flashcards ?? [],
          glossary: data.glossary ?? [],
          videos: data.videos ?? [],
          dynamicDiagrams: data.dynamicDiagrams,
          lineByLineSections: data.lineByLineSections,
          builtInLabId: data.builtInLabId,
          createdAt: data.deckCreatedAt || new Date().toISOString(),
        });
      });
      onDecks(decks, ids);
    },
    (error) => {
      if (onSyncError) {
        onSyncError(error);
      }
      handleFirestoreError(error, OperationType.LIST, collectionPath);
    }
  );
}

export function subscribeUserProgress(
  uid: string,
  onProgress: (progressMap: Record<string, DeckProgress>, cloudProgressIds: Set<string>) => void,
  onSyncError?: (error: unknown) => void
): () => void {
  const cleanUid = sanitizeFirestoreId(uid);
  const collectionPath = `users/${cleanUid}/progress`;
  const q = query(
    collection(db, 'users', cleanUid, 'progress'),
    where('ownerId', '==', cleanUid),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const progressMap: Record<string, DeckProgress> = {};
      const ids = new Set<string>();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const deckId = data.deckId || docSnap.id;
        ids.add(deckId);
        progressMap[deckId] = {
          understoodConceptIds: data.understoodConceptIds ?? [],
          cardMastery: data.cardMastery ?? {},
          readLineSectionIds: data.readLineSectionIds ?? [],
        };
      });
      onProgress(progressMap, ids);
    },
    (error) => {
      if (onSyncError) {
        onSyncError(error);
      }
      handleFirestoreError(error, OperationType.LIST, collectionPath);
    }
  );
}

export async function saveDeckToCloud(
  uid: string,
  deck: StudyDeck,
  existsInCloud: boolean
): Promise<void> {
  const cleanUid = sanitizeFirestoreId(uid);
  const payload = prepareDeckForFirestore(deck, cleanUid);
  const docPath = `users/${cleanUid}/decks/${payload.id}`;
  const deckRef = doc(db, 'users', cleanUid, 'decks', payload.id);

  try {
    if (existsInCloud) {
      try {
        await updateDoc(deckRef, {
          title: payload.title,
          domain: payload.domain,
          bigPicture: payload.bigPicture,
          pillars: payload.pillars,
          concepts: payload.concepts,
          flashcards: payload.flashcards,
          glossary: payload.glossary,
          videos: payload.videos,
          ...(payload.dynamicDiagrams ? { dynamicDiagrams: payload.dynamicDiagrams } : {}),
          ...(payload.lineByLineSections ? { lineByLineSections: payload.lineByLineSections } : {}),
          updatedAt: serverTimestamp(),
        });
        return;
      } catch (updateErr) {
        const msg = updateErr instanceof Error ? updateErr.message : '';
        if (!msg.includes('not-found') && !msg.includes('No document to update')) {
          throw updateErr;
        }
      }
    }

    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(deckRef);
      if (!snap.exists()) {
        transaction.set(deckRef, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.update(deckRef, {
          title: payload.title,
          domain: payload.domain,
          bigPicture: payload.bigPicture,
          pillars: payload.pillars,
          concepts: payload.concepts,
          flashcards: payload.flashcards,
          glossary: payload.glossary,
          videos: payload.videos,
          ...(payload.dynamicDiagrams ? { dynamicDiagrams: payload.dynamicDiagrams } : {}),
          ...(payload.lineByLineSections ? { lineByLineSections: payload.lineByLineSections } : {}),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function saveProgressToCloud(
  uid: string,
  deckId: string,
  progress: DeckProgress,
  existsInCloud: boolean
): Promise<void> {
  const cleanUid = sanitizeFirestoreId(uid);
  const payload = prepareProgressForFirestore(deckId, cleanUid, progress);
  const docPath = `users/${cleanUid}/progress/${payload.deckId}`;
  const progressRef = doc(db, 'users', cleanUid, 'progress', payload.deckId);

  try {
    if (existsInCloud) {
      try {
        await updateDoc(progressRef, {
          understoodConceptIds: payload.understoodConceptIds,
          cardMastery: payload.cardMastery,
          readLineSectionIds: payload.readLineSectionIds,
          updatedAt: serverTimestamp(),
        });
        return;
      } catch (updateErr) {
        const msg = updateErr instanceof Error ? updateErr.message : '';
        if (!msg.includes('not-found') && !msg.includes('No document to update')) {
          throw updateErr;
        }
      }
    }

    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(progressRef);
      if (!snap.exists()) {
        transaction.set(progressRef, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.update(progressRef, {
          understoodConceptIds: payload.understoodConceptIds,
          cardMastery: payload.cardMastery,
          readLineSectionIds: payload.readLineSectionIds,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteDeckFromCloud(uid: string, deckId: string): Promise<void> {
  const cleanUid = sanitizeFirestoreId(uid);
  const cleanDeckId = sanitizeFirestoreId(deckId);
  const deckPath = `users/${cleanUid}/decks/${cleanDeckId}`;
  const progressPath = `users/${cleanUid}/progress/${cleanDeckId}`;

  try {
    await deleteDoc(doc(db, 'users', cleanUid, 'decks', cleanDeckId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, deckPath);
  }

  try {
    await deleteDoc(doc(db, 'users', cleanUid, 'progress', cleanDeckId));
  } catch {
    // Ignore if progress doc wasn't created yet
    void progressPath;
  }
}
