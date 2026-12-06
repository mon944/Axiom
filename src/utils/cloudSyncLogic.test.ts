import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mergeCloudAndLocalDecks,
  mergeCloudAndLocalProgress,
} from './cloudSyncLogic';
import { ISO_GPS_SEED_DECK } from '../data/isoGpsSeed';
import type { StudyDeck } from '../types/study';

test('mergeCloudAndLocalDecks preserves cloud decks, unsynced local decks, and latest seed deck', () => {
  const cloudDeck: StudyDeck = {
    ...ISO_GPS_SEED_DECK,
    id: 'deck-cloud-1',
    title: 'Thermodynamics Notes',
    createdAt: '2026-12-06T09:00:00.000Z',
  };
  const localUnsynced: StudyDeck = {
    ...ISO_GPS_SEED_DECK,
    id: 'deck-local-2',
    title: 'Fluid Mechanics PDF',
    createdAt: '2026-12-06T10:00:00.000Z',
  };
  const staleSeed: StudyDeck = {
    ...ISO_GPS_SEED_DECK,
    glossary: [],
  };

  const merged = mergeCloudAndLocalDecks(
    [cloudDeck],
    [staleSeed, localUnsynced],
    ISO_GPS_SEED_DECK
  );

  assert.equal(merged.length, 3);
  assert.ok(merged.some((d) => d.id === 'deck-cloud-1'));
  assert.ok(merged.some((d) => d.id === 'deck-local-2'));
  const seed = merged.find((d) => d.id === ISO_GPS_SEED_DECK.id);
  assert.ok(seed && seed.glossary.length === ISO_GPS_SEED_DECK.glossary.length);
});

test('mergeCloudAndLocalProgress unions read sections and understood concepts across devices', () => {
  const merged = mergeCloudAndLocalProgress(
    {
      'deck-1': {
        understoodConceptIds: ['c1', 'c2'],
        cardMastery: { f1: 'known', f2: 'review' },
        readLineSectionIds: ['sec-1'],
      },
    },
    {
      'deck-1': {
        understoodConceptIds: ['c2', 'c3'],
        cardMastery: { f1: 'review', f3: 'known' },
        readLineSectionIds: ['sec-2'],
      },
    }
  );

  assert.deepEqual(merged['deck-1'].understoodConceptIds.sort(), ['c1', 'c2', 'c3']);
  assert.deepEqual(merged['deck-1'].readLineSectionIds?.sort(), ['sec-1', 'sec-2']);
  assert.equal(merged['deck-1'].cardMastery.f1, 'known');
  assert.equal(merged['deck-1'].cardMastery.f3, 'known');
});
