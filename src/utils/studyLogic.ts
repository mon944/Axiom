import type {
  CardMasteryStatus,
  Flashcard,
  GlossaryTerm,
} from '../types/study';

export interface ToleranceZoneEvaluation {
  squareAccepted: boolean;
  circleAccepted: boolean;
  radialDeviation: number;
  squareArea: number;
  circleArea: number;
  areaGainPercent: number;
  verdictLabel: string;
}

/**
 * Evaluates a hole center offset (dx, dy) against a bilateral square tolerance zone
 * vs its circumscribed ISO GPS cylindrical tolerance zone.
 */
export function evaluateToleranceZone(
  dx: number,
  dy: number,
  squareSide = 0.07,
  circleDiameter = 0.1
): ToleranceZoneEvaluation {
  const halfSide = squareSide / 2;
  const radius = circleDiameter / 2;
  const radialDeviation = Math.hypot(dx, dy);

  const squareAccepted =
    Math.abs(dx) <= halfSide + 1e-9 && Math.abs(dy) <= halfSide + 1e-9;
  const circleAccepted = radialDeviation <= radius + 1e-9;

  const squareArea = squareSide * squareSide;
  const circleArea = Math.PI * radius * radius;
  const areaGainPercent = Math.round(((circleArea - squareArea) / squareArea) * 100);

  let verdictLabel = 'Rejected by both zones';
  if (squareAccepted && circleAccepted) {
    verdictLabel = 'Accepted by both Square & Cylindrical zones';
  } else if (!squareAccepted && circleAccepted) {
    verdictLabel = 'Bonus Zone: Rejected by Square, Accepted by ISO GPS Circle';
  }

  return {
    squareAccepted,
    circleAccepted,
    radialDeviation: Number(radialDeviation.toFixed(4)),
    squareArea: Number(squareArea.toFixed(5)),
    circleArea: Number(circleArea.toFixed(5)),
    areaGainPercent,
    verdictLabel,
  };
}

export interface MmrEvaluation {
  kind: 'external' | 'internal';
  mms: number;
  lms: number;
  mmvs: number;
  bonusTolerance: number;
  totalAllowance: number;
  passesGoGauge: boolean;
  effectiveEnvelope: number;
  statusText: string;
}

/**
 * Calculates Maximum Material Virtual Size (MMVS), bonus tolerance,
 * total geometrical allowance, and GO-gauge conformance.
 */
export function calculateMmrBonus(
  kind: 'external' | 'internal',
  mms: number,
  lms: number,
  baseTolerance: number,
  actualDiameter: number,
  actualDeviation: number
): MmrEvaluation {
  const clampedDia =
    kind === 'external'
      ? Math.min(mms, Math.max(lms, actualDiameter))
      : Math.max(mms, Math.min(lms, actualDiameter));

  const mmvs =
    kind === 'external'
      ? Number((mms + baseTolerance).toFixed(3))
      : Number((mms - baseTolerance).toFixed(3));

  const bonusTolerance = Number(Math.abs(clampedDia - mms).toFixed(3));
  const totalAllowance = Number((baseTolerance + bonusTolerance).toFixed(3));
  const effectiveEnvelope =
    kind === 'external'
      ? Number((clampedDia + actualDeviation).toFixed(3))
      : Number((clampedDia - actualDeviation).toFixed(3));

  const passesGoGauge = actualDeviation <= totalAllowance + 1e-6;
  const statusText = passesGoGauge
    ? `PASSES GO-GAUGE (MMVS Ø${mmvs.toFixed(2)} mm)`
    : `INTERFERENCE VIOLATION (Exceeds Ø${totalAllowance.toFixed(2)} mm allowance)`;

  return {
    kind,
    mms,
    lms,
    mmvs,
    bonusTolerance,
    totalAllowance,
    passesGoGauge,
    effectiveEnvelope,
    statusText,
  };
}

export interface FastenerCalculation {
  assemblyType: 'floating' | 'fixed';
  permissibleTolerance: number;
  projectedMinimum: number;
  projectedAngleOffset: number;
  interferesWithoutProjection: boolean;
}

/**
 * Computes Floating (T = H - F) vs Fixed ((H - F) / 2) fastener positional tolerance
 * and radial overhang caused by angular tilt through a mating plate.
 */
export function calculateFastenerAllocation(
  assemblyType: 'floating' | 'fixed',
  holeMinDia: number,
  fastenerMaxDia: number,
  plateThickness: number,
  holeTiltDeg: number
): FastenerCalculation {
  const clearance = Math.max(0, holeMinDia - fastenerMaxDia);
  const permissibleTolerance =
    assemblyType === 'floating' ? clearance : clearance / 2;

  const angleRad = (Math.abs(holeTiltDeg) * Math.PI) / 180;
  const projectedAngleOffset = Number((plateThickness * Math.tan(angleRad)).toFixed(3));
  const interferesWithoutProjection =
    assemblyType === 'fixed' && projectedAngleOffset > clearance / 2;

  return {
    assemblyType,
    permissibleTolerance: Number(permissibleTolerance.toFixed(3)),
    projectedMinimum: assemblyType === 'fixed' ? plateThickness : 0,
    projectedAngleOffset,
    interferesWithoutProjection,
  };
}

export function filterFlashcards(
  cards: Flashcard[],
  masteryMap: Record<string, CardMasteryStatus>,
  filter: 'all' | 'review' | 'known' | 'unseen',
  topic: string
): Flashcard[] {
  return cards.filter((card) => {
    const status: CardMasteryStatus = masteryMap[card.id] ?? 'unseen';
    const matchesStatus = filter === 'all' || status === filter;
    const matchesTopic = topic === 'All' || card.topic === topic;
    return matchesStatus && matchesTopic;
  });
}

export function computeStudyProgress(
  totalConcepts: number,
  understoodIds: string[],
  cards: Flashcard[],
  masteryMap: Record<string, CardMasteryStatus>
): {
  conceptsDone: number;
  conceptsTotal: number;
  cardsKnown: number;
  cardsReview: number;
  cardsTotal: number;
  overallPercent: number;
} {
  const conceptsDone = understoodIds.length;
  const cardsKnown = cards.filter((c) => masteryMap[c.id] === 'known').length;
  const cardsReview = cards.filter((c) => masteryMap[c.id] === 'review').length;
  const totalItems = totalConcepts + cards.length;
  const completedItems = conceptsDone + cardsKnown;
  const overallPercent =
    totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return {
    conceptsDone,
    conceptsTotal: totalConcepts,
    cardsKnown,
    cardsReview,
    cardsTotal: cards.length,
    overallPercent,
  };
}

function normalizeSearchToken(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]+/g, '');
}

function buildQueryVariants(rawQuery: string): string[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const variants = new Set<string>([q]);
  const compact = normalizeSearchToken(q);
  if (compact) variants.add(compact);

  // Support simple plural forms like "TEDs" -> "ted", "FOSes" -> "fos", "datums" -> "datum"
  if (q.length > 3 && q.endsWith('es')) {
    variants.add(q.slice(0, -2));
    const compactStem = normalizeSearchToken(q.slice(0, -2));
    if (compactStem) variants.add(compactStem);
  }
  if (q.length > 2 && q.endsWith('s') && !q.endsWith('ss')) {
    variants.add(q.slice(0, -1));
    const compactStem = normalizeSearchToken(q.slice(0, -1));
    if (compactStem) variants.add(compactStem);
  }
  return Array.from(variants).filter(Boolean);
}

export function filterGlossary(
  terms: GlossaryTerm[],
  query: string,
  category: string
): GlossaryTerm[] {
  const variants = buildQueryVariants(query);
  return terms.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (variants.length === 0) return true;

    const searchableFields = [
      item.term,
      item.fullForm ?? '',
      item.symbol ?? '',
      item.plainDefinition,
      item.analogy,
      item.pdfExample,
      item.banglaMeaning ?? '',
      ...(item.aliases ?? []),
      ...(item.similarWords ?? []),
    ];

    return searchableFields.some((field) => {
      if (!field) return false;
      const lower = field.toLowerCase();
      const compactField = normalizeSearchToken(field);
      return variants.some(
        (variant) =>
          lower.includes(variant) ||
          (compactField.length > 0 && compactField.includes(variant))
      );
    });
  });
}

export function validatePdfFile(file: {
  name: string;
  type: string;
  size: number;
}): { valid: boolean; error?: string } {
  const isPdfType =
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    return { valid: false, error: 'Please upload a valid PDF document (.pdf).' };
  }
  const maxBytes = 25 * 1024 * 1024;
  if (file.size <= 0) {
    return { valid: false, error: 'The selected PDF file appears to be empty.' };
  }
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: 'PDF exceeds the 25 MB upload limit. Please choose a smaller file.',
    };
  }
  return { valid: true };
}
