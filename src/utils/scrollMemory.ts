import type { StudySectionTab } from '../types/study';

export function getTabScrollKey(deckId: string, tab: StudySectionTab): string {
  return `${deckId}:${tab}`;
}

export function saveTabScroll(
  positions: Record<string, number>,
  deckId: string,
  tab: StudySectionTab,
  scrollY: number
): Record<string, number> {
  const key = getTabScrollKey(deckId, tab);
  const clamped = Number.isFinite(scrollY) ? Math.max(0, Math.round(scrollY)) : 0;
  return {
    ...positions,
    [key]: clamped,
  };
}

export function getRestoredTabScroll(
  positions: Record<string, number>,
  deckId: string,
  tab: StudySectionTab
): number {
  const key = getTabScrollKey(deckId, tab);
  const value = positions[key];
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : 0;
}
