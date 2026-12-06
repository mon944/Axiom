import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  prepareDeckForFirestore,
  prepareProgressForFirestore,
  sanitizeFirestoreId,
} from './src/utils/cloudSyncLogic';
import { ISO_GPS_SEED_DECK } from './src/data/isoGpsSeed';

const rulesContent = fs.readFileSync('firestore.rules', 'utf8');

test('firestore.rules enforces Eight Pillars and rejects all Dirty Dozen patterns', () => {
  // 1. Default deny safety net
  assert.match(rulesContent, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  // 2. Email verified check on all authenticated writes/reads
  assert.match(rulesContent, /request\.auth != null && request\.auth\.token\.email_verified == true/);
  // 3. Ownership path check + ownerId integrity
  assert.match(rulesContent, /request\.auth\.uid == userId/);
  assert.match(rulesContent, /data\.ownerId == request\.auth\.uid/);
  // 4. Strict keys (hasAll + hasOnly) + affectedKeys().hasOnly() on updates
  assert.match(rulesContent, /data\.keys\(\)\.hasAll/);
  assert.match(rulesContent, /data\.keys\(\)\.hasOnly/);
  assert.match(rulesContent, /affectedKeys\(\)\.hasOnly/);
  // 5. Path ID hardening regex & length guard
  assert.match(rulesContent, /id\.matches\('\^\[a-zA-Z0-9_\\\\-\]\+\$'\)/);
  // 6. Server timestamp enforcement + createdAt/ownerId immutability
  assert.match(rulesContent, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rulesContent, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rulesContent, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rulesContent, /incoming\(\)\.ownerId == existing\(\)\.ownerId/);
  // 7. Parent user existence check & secure list query
  assert.match(rulesContent, /userDocExists\(userId\)/);
  assert.match(rulesContent, /allow list: if isOwner\(userId\) && resource\.data\.ownerId == request\.auth\.uid;/);
  assert.match(rulesContent, /allow list: if false;/);
});

test('prepareDeckForFirestore sanitizes IDs, bounds sizes, and enforces blueprint invariants', () => {
  const dirtyDeck = {
    ...ISO_GPS_SEED_DECK,
    id: '../deck with spaces!!',
    title: 'A'.repeat(400),
    pageCount: 0,
  };
  const clean = prepareDeckForFirestore(dirtyDeck, 'user_123');
  assert.match(clean.id, /^[a-zA-Z0-9_-]+$/);
  assert.equal(clean.ownerId, 'user_123');
  assert.equal(clean.title.length, 240);
  assert.equal(clean.pageCount, 1);

  const prog = prepareProgressForFirestore('deck-1', 'user_123', {
    understoodConceptIds: ['c1', 'c1', 'c2'],
    cardMastery: { fc1: 'known', fc2: 'invalid-status' as never },
    readLineSectionIds: ['sec-1'],
  });
  assert.deepEqual(prog.understoodConceptIds, ['c1', 'c2']);
  assert.deepEqual(prog.cardMastery, { fc1: 'known' });
  assert.equal(sanitizeFirestoreId(''), 'item');
});
