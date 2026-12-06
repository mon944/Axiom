import type { CardMasteryStatus, DeckProgress, StudyDeck } from '../types/study';
import { mergeSeedDeckUpdates } from './lineReader';

const MAX_FIRESTORE_JSON_BYTES = 850_000;

export function sanitizeFirestoreId(rawId: string): string {
  const cleaned = rawId.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  return (cleaned || 'item').slice(0, 128);
}

function clampString(value: string | undefined, fallback: string, maxLen: number): string {
  const str = typeof value === 'string' && value.trim() ? value.trim() : fallback;
  return str.slice(0, maxLen);
}

export interface FirestoreDeckPayload {
  id: string;
  ownerId: string;
  title: string;
  domain: string;
  sourceFileName: string;
  pageCount: number;
  readMinutes: number;
  bigPicture: string;
  pillars: StudyDeck['pillars'];
  concepts: StudyDeck['concepts'];
  flashcards: StudyDeck['flashcards'];
  glossary: StudyDeck['glossary'];
  videos: StudyDeck['videos'];
  dynamicDiagrams?: StudyDeck['dynamicDiagrams'];
  lineByLineSections?: StudyDeck['lineByLineSections'];
  builtInLabId?: string;
  deckCreatedAt: string;
}

/**
 * Normalizes and bounds a StudyDeck to satisfy firebase-blueprint.json schema
 * and Firestore's 1 MB document limit before writing to Firestore.
 */
export function prepareDeckForFirestore(
  deck: StudyDeck,
  ownerId: string
): FirestoreDeckPayload {
  const id = sanitizeFirestoreId(deck.id);
  const cleanOwnerId = sanitizeFirestoreId(ownerId);

  const payload: FirestoreDeckPayload = {
    id,
    ownerId: cleanOwnerId,
    title: clampString(deck.title, 'Untitled Study Deck', 240),
    domain: clampString(deck.domain, 'Engineering', 160),
    sourceFileName: clampString(deck.sourceFileName, 'document.pdf', 260),
    pageCount: Math.max(1, Math.min(5000, Math.round(Number(deck.pageCount) || 1))),
    readMinutes: Math.max(1, Math.min(1000, Math.round(Number(deck.readMinutes) || 1))),
    bigPicture: clampString(deck.bigPicture, 'Study summary generated from uploaded PDF.', 4000),
    pillars: (deck.pillars ?? []).slice(0, 5),
    concepts: (deck.concepts ?? []).slice(0, 20),
    flashcards: (deck.flashcards ?? []).slice(0, 40),
    glossary: (deck.glossary ?? []).slice(0, 80),
    videos: (deck.videos ?? []).slice(0, 15),
    deckCreatedAt: clampString(deck.createdAt, new Date().toISOString(), 64),
  };

  if (deck.dynamicDiagrams && deck.dynamicDiagrams.length > 0) {
    payload.dynamicDiagrams = deck.dynamicDiagrams.slice(0, 10);
  }
  if (deck.builtInLabId) {
    payload.builtInLabId = clampString(deck.builtInLabId, 'iso-gps', 40);
  }

  let sections = deck.lineByLineSections ? deck.lineByLineSections.slice(0, 40) : undefined;
  if (sections && sections.length > 0) {
    payload.lineByLineSections = sections;
    // Ensure total document stays safely beneath Firestore's 1 MB per-doc limit
    while (
      sections.length > 0 &&
      new TextEncoder().encode(JSON.stringify(payload)).length > MAX_FIRESTORE_JSON_BYTES
    ) {
      sections = sections.slice(0, sections.length - 1);
      if (sections.length > 0) {
        payload.lineByLineSections = sections;
      } else {
        delete payload.lineByLineSections;
      }
    }
  }

  return payload;
}

export interface FirestoreProgressPayload {
  deckId: string;
  ownerId: string;
  understoodConceptIds: string[];
  cardMastery: Record<string, CardMasteryStatus>;
  readLineSectionIds: string[];
}

export function prepareProgressForFirestore(
  deckId: string,
  ownerId: string,
  progress: DeckProgress
): FirestoreProgressPayload {
  const uniqueConcepts = Array.from(new Set(progress.understoodConceptIds ?? []))
    .filter((id) => typeof id === 'string' && id.length > 0)
    .slice(0, 40);

  const uniqueLineSections = Array.from(new Set(progress.readLineSectionIds ?? []))
    .filter((id) => typeof id === 'string' && id.length > 0)
    .slice(0, 50);

  const cleanCardMastery: Record<string, CardMasteryStatus> = {};
  const entries = Object.entries(progress.cardMastery ?? {}).slice(0, 80);
  for (const [cardId, status] of entries) {
    if (status === 'known' || status === 'review' || status === 'unseen') {
      cleanCardMastery[cardId] = status;
    }
  }

  return {
    deckId: sanitizeFirestoreId(deckId),
    ownerId: sanitizeFirestoreId(ownerId),
    understoodConceptIds: uniqueConcepts,
    cardMastery: cleanCardMastery,
    readLineSectionIds: uniqueLineSections,
  };
}

/**
 * Merges cloud-synced decks with local browser decks and ensures the built-in
 * seed deck always carries its latest local improvements.
 */
export function mergeCloudAndLocalDecks(
  cloudDecks: StudyDeck[],
  localDecks: StudyDeck[],
  seedDeck: StudyDeck
): StudyDeck[] {
  const byId = new Map<string, StudyDeck>();
  for (const deck of cloudDecks) {
    byId.set(deck.id, deck);
  }
  for (const deck of localDecks) {
    if (!byId.has(deck.id)) {
      byId.set(deck.id, deck);
    }
  }
  const combined = Array.from(byId.values()).sort((a, b) =>
    (b.createdAt || '').localeCompare(a.createdAt || '')
  );
  return mergeSeedDeckUpdates(combined, seedDeck);
}

/**
 * Merges cloud and local study progress non-destructively so work completed
 * offline or before sign-in is preserved when syncing with Firestore.
 */
export function mergeCloudAndLocalProgress(
  cloudProgress: Record<string, DeckProgress>,
  localProgress: Record<string, DeckProgress>
): Record<string, DeckProgress> {
  const merged: Record<string, DeckProgress> = { ...localProgress };

  for (const [deckId, cloudItem] of Object.entries(cloudProgress)) {
    const localItem = merged[deckId];
    if (!localItem) {
      merged[deckId] = {
        understoodConceptIds: [...(cloudItem.understoodConceptIds ?? [])],
        cardMastery: { ...(cloudItem.cardMastery ?? {}) },
        readLineSectionIds: [...(cloudItem.readLineSectionIds ?? [])],
      };
      continue;
    }

    const understoodConceptIds = Array.from(
      new Set([
        ...(localItem.understoodConceptIds ?? []),
        ...(cloudItem.understoodConceptIds ?? []),
      ])
    );

    const readLineSectionIds = Array.from(
      new Set([
        ...(localItem.readLineSectionIds ?? []),
        ...(cloudItem.readLineSectionIds ?? []),
      ])
    );

    merged[deckId] = {
      understoodConceptIds,
      cardMastery: {
        ...(localItem.cardMastery ?? {}),
        ...(cloudItem.cardMastery ?? {}),
      },
      readLineSectionIds,
    };
  }

  return merged;
}
