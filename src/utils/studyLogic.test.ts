import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFastenerAllocation,
  calculateMmrBonus,
  computeStudyProgress,
  evaluateToleranceZone,
  filterFlashcards,
  filterGlossary,
  validatePdfFile,
} from './studyLogic';
import type { Flashcard, GlossaryTerm } from '../types/study';

test('evaluateToleranceZone accurately distinguishes square vs cylindrical bonus zone', () => {
  const insideBoth = evaluateToleranceZone(0.02, 0.02, 0.07, 0.1);
  assert.equal(insideBoth.squareAccepted, true);
  assert.equal(insideBoth.circleAccepted, true);

  // Diagonal corner at (0.04, 0.025) -> r = sqrt(0.0016 + 0.000625) = 0.04717 <= 0.05
  // Outside 0.07 square (halfSide = 0.035), yet inside Ø0.10 circle!
  const diagonalBonus = evaluateToleranceZone(0.04, 0.025, 0.07, 0.1);
  assert.equal(diagonalBonus.squareAccepted, false);
  assert.equal(diagonalBonus.circleAccepted, true);
  assert.ok(diagonalBonus.areaGainPercent >= 57);

  const outsideBoth = evaluateToleranceZone(0.045, 0.045, 0.07, 0.1);
  assert.equal(outsideBoth.squareAccepted, false);
  assert.equal(outsideBoth.circleAccepted, false);
});

test('calculateMmrBonus computes external shaft and internal hole MMVS and bonus', () => {
  // Worked Example 1 from PDF: Shaft Ø10 (0/-0.1) | Straightness Ø0.1 (M)
  const shaftAt995 = calculateMmrBonus('external', 10.0, 9.9, 0.1, 9.95, 0.14);
  assert.equal(shaftAt995.mmvs, 10.1);
  assert.equal(shaftAt995.bonusTolerance, 0.05);
  assert.equal(shaftAt995.totalAllowance, 0.15);
  assert.equal(shaftAt995.passesGoGauge, true);

  const shaftFail = calculateMmrBonus('external', 10.0, 9.9, 0.1, 10.0, 0.14);
  assert.equal(shaftFail.bonusTolerance, 0);
  assert.equal(shaftFail.totalAllowance, 0.1);
  assert.equal(shaftFail.passesGoGauge, false);

  // Worked Example 1 from PDF: Hole Ø12 (+0.1/0) | Position Ø0.2 (M)
  const holeAt1210 = calculateMmrBonus('internal', 12.0, 12.1, 0.2, 12.1, 0.28);
  assert.equal(holeAt1210.mmvs, 11.8);
  assert.equal(holeAt1210.bonusTolerance, 0.1);
  assert.equal(holeAt1210.totalAllowance, 0.3);
  assert.equal(holeAt1210.passesGoGauge, true);
});

test('calculateFastenerAllocation differentiates floating vs fixed threaded joints', () => {
  // M12 bolt (F=12.0), Ø12.4 hole (H=12.4), 16mm top plate
  const floating = calculateFastenerAllocation('floating', 12.4, 12.0, 16, 0.5);
  assert.equal(floating.permissibleTolerance, 0.4);
  assert.equal(floating.projectedMinimum, 0);

  const fixed = calculateFastenerAllocation('fixed', 12.4, 12.0, 16, 1.0);
  assert.equal(fixed.permissibleTolerance, 0.2);
  assert.equal(fixed.projectedMinimum, 16);
  assert.equal(fixed.interferesWithoutProjection, true);
});

test('filterFlashcards and computeStudyProgress track deck mastery', () => {
  const cards: Flashcard[] = [
    { id: 'c1', topic: 'Datums', front: 'Q1', back: 'A1', memoryHook: 'H1', sourceRef: 'S5' },
    { id: 'c2', topic: 'MMR', front: 'Q2', back: 'A2', memoryHook: 'H2', sourceRef: 'S3' },
    { id: 'c3', topic: 'Datums', front: 'Q3', back: 'A3', memoryHook: 'H3', sourceRef: 'S5' },
  ];
  const mastery = { c1: 'known' as const, c2: 'review' as const };

  assert.equal(filterFlashcards(cards, mastery, 'review', 'All').length, 1);
  assert.equal(filterFlashcards(cards, mastery, 'all', 'Datums').length, 2);

  const progress = computeStudyProgress(2, ['m1'], cards, mastery);
  assert.equal(progress.conceptsDone, 1);
  assert.equal(progress.cardsKnown, 1);
  assert.equal(progress.cardsReview, 1);
  assert.equal(progress.overallPercent, 40); // 2 of 5
});

test('filterGlossary searches across terms, symbols, and definitions', () => {
  const terms: GlossaryTerm[] = [
    {
      id: 'g1',
      term: 'Maximum Material Virtual Size',
      symbol: 'MMVS',
      category: 'Modifiers',
      plainDefinition: 'Worst-case GO-gauge size.',
      analogy: 'A doorway frame.',
      pdfExample: 'MMVS = 10.10 mm',
    },
    {
      id: 'g2',
      term: 'Datum Feature Simulator',
      symbol: 'DFS',
      category: 'Datums',
      plainDefinition: 'Precision granite plate or pin.',
      analogy: 'A flat kitchen counter.',
      pdfExample: 'Granite surface plate',
    },
  ];
  assert.equal(filterGlossary(terms, 'mmvs', 'All').length, 1);
  assert.equal(filterGlossary(terms, 'granite', 'Datums').length, 1);
  assert.equal(filterGlossary(terms, 'granite', 'Modifiers').length, 0);
});

import {
  findSeedWordDefinition,
  normalizeLookupWord,
  validateWordLookupInput,
} from './wordLookup';
import {
  countLineReaderStats,
  filterLineSections,
  mergeSeedDeckUpdates,
} from './lineReader';
import { ISO_GPS_SEED_DECK } from '../data/isoGpsSeed';

test('validatePdfFile enforces .pdf type and size limits', () => {
  assert.equal(validatePdfFile({ name: 'notes.pdf', type: 'application/pdf', size: 1024 }).valid, true);
  assert.equal(validatePdfFile({ name: 'notes.txt', type: 'text/plain', size: 1024 }).valid, false);
  assert.equal(validatePdfFile({ name: 'empty.pdf', type: 'application/pdf', size: 0 }).valid, false);
  assert.equal(validatePdfFile({ name: 'huge.pdf', type: 'application/pdf', size: 30 * 1024 * 1024 }).valid, false);
});

test('wordLookup utilities normalize, validate, and match Bangla seed meanings', () => {
  assert.equal(normalizeLookupWord('  "Ambiguity," '), 'Ambiguity');
  assert.equal(validateWordLookupInput('   ').valid, false);
  assert.equal(validateWordLookupInput('a'.repeat(90)).valid, false);

  const valid = validateWordLookupInput('  tolerance. ');
  assert.equal(valid.valid, true);
  assert.equal(valid.cleaned, 'tolerance');

  const seed = findSeedWordDefinition('Tolerance!');
  assert.ok(seed);
  assert.ok(seed.banglaMeaning.includes('সহনশীলতা'));
  assert.ok(seed.similarEnglishWords.length >= 3);
});

test('lineReader filters PDF lines, counts sections, and merges updated seed deck safely', () => {
  const sections = ISO_GPS_SEED_DECK.lineByLineSections ?? [];
  const stats = countLineReaderStats(sections);
  assert.equal(stats.totalSections, 10);
  assert.ok(stats.totalLines >= 80);
  assert.ok(stats.totalWordsExplained >= 80);

  const bonusMatches = filterLineSections(sections, 'all', 'দ্ব্যর্থতা');
  assert.equal(bonusMatches.length, 1);
  assert.equal(bonusMatches[0].id, 'sec-1');

  assert.equal(filterLineSections(sections, 'all', 'ISO 2768-1').length, 1);
  assert.equal(filterLineSections(sections, 'all', 'Thread Diameter Basis').length, 1);
  assert.equal(filterLineSections(sections, 'all', 'Symmetry').length, 2);
  assert.equal(filterLineSections(sections, 'all', '14638').length, 1);

  const scoped = filterLineSections(sections, 'sec-5', '');
  assert.equal(scoped.length, 1);
  assert.equal(scoped[0].sectionNumber, 'Section 5');

  const staleSeed = { ...ISO_GPS_SEED_DECK, lineByLineSections: undefined };
  const customDeck = { ...ISO_GPS_SEED_DECK, id: 'custom-1', title: 'Custom Notes' };
  const merged = mergeSeedDeckUpdates([staleSeed, customDeck], ISO_GPS_SEED_DECK);
  assert.equal(merged.length, 2);
  assert.ok(merged[0].lineByLineSections && merged[0].lineByLineSections.length === 10);
  assert.equal(merged[1].title, 'Custom Notes');
});

import {
  getRestoredTabScroll,
  getTabScrollKey,
  saveTabScroll,
} from './scrollMemory';

test('scrollMemory saves and restores independent scroll offsets per deck and tab', () => {
  assert.equal(getTabScrollKey('deck-a', 'lines'), 'deck-a:lines');

  let positions: Record<string, number> = {};
  positions = saveTabScroll(positions, 'deck-a', 'lines', 1842.6);
  positions = saveTabScroll(positions, 'deck-a', 'concepts', 420);
  positions = saveTabScroll(positions, 'deck-a', 'glossary', -50);

  assert.equal(getRestoredTabScroll(positions, 'deck-a', 'lines'), 1843);
  assert.equal(getRestoredTabScroll(positions, 'deck-a', 'concepts'), 420);
  assert.equal(getRestoredTabScroll(positions, 'deck-a', 'glossary'), 0);
  assert.equal(getRestoredTabScroll(positions, 'deck-b', 'lines'), 0);
});

test('expanded glossary and wordLookup resolve plural acronyms like TEDs and full forms', () => {
  const tedsMatches = filterGlossary(ISO_GPS_SEED_DECK.glossary, 'TEDs', 'All');
  assert.ok(tedsMatches.some((t) => t.id === 'ted'));
  const tedTerm = tedsMatches.find((t) => t.id === 'ted');
  assert.ok(tedTerm?.fullForm?.includes('Theoretically Exact Dimension'));

  assert.ok(filterGlossary(ISO_GPS_SEED_DECK.glossary, 'CMM', 'All').length >= 1);
  assert.ok(filterGlossary(ISO_GPS_SEED_DECK.glossary, 'FOS', 'All').length >= 1);
  assert.ok(filterGlossary(ISO_GPS_SEED_DECK.glossary, 'GD&T', 'All').length >= 1);
  assert.ok(filterGlossary(ISO_GPS_SEED_DECK.glossary, 'ISO 2768', 'All').length >= 1);
  assert.ok(filterGlossary(ISO_GPS_SEED_DECK.glossary, 'RPR', 'All').length >= 1);

  const tedWord = findSeedWordDefinition('TEDs');
  assert.ok(tedWord);
  assert.equal(tedWord.fullForm, 'Theoretically Exact Dimension(s)');
  assert.ok(tedWord.banglaMeaning.length > 0);

  const cmmWord = findSeedWordDefinition('CMM');
  assert.ok(cmmWord);
  assert.equal(cmmWord.fullForm, 'Coordinate Measuring Machine');
});

