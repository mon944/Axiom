import type { PdfLineSection, StudyDeck } from '../types/study';

export interface LineReaderStats {
  totalSections: number;
  totalLines: number;
  totalWordsExplained: number;
}

/**
 * Counts topics, individual PDF lines, and inline hard-word meanings
 * across a deck's line-by-line guide.
 */
export function countLineReaderStats(sections: PdfLineSection[]): LineReaderStats {
  let totalLines = 0;
  let totalWordsExplained = 0;

  for (const section of sections) {
    totalLines += section.lines.length;
    for (const line of section.lines) {
      totalWordsExplained += line.wordMeanings.length;
    }
  }

  return {
    totalSections: sections.length,
    totalLines,
    totalWordsExplained,
  };
}

/**
 * Filters PDF sections by selected topic ID and keyword query across
 * the original PDF line, plain explanation, word meanings, Bangla meanings,
 * and topic summary. Preserves PDF order.
 */
export function filterLineSections(
  sections: PdfLineSection[],
  selectedSectionId: string,
  query: string
): PdfLineSection[] {
  const q = query.trim().toLowerCase();

  const scoped =
    selectedSectionId === 'all'
      ? sections
      : sections.filter((section) => section.id === selectedSectionId);

  if (!q) {
    return scoped;
  }

  const results: PdfLineSection[] = [];

  for (const section of scoped) {
    const sectionMatches =
      section.title.toLowerCase().includes(q) ||
      section.sectionNumber.toLowerCase().includes(q) ||
      section.simpleTopicSummary.toLowerCase().includes(q) ||
      section.banglaTopicSummary.toLowerCase().includes(q) ||
      section.keyTakeaways.some((item) => item.toLowerCase().includes(q));

    const matchingLines = section.lines.filter((line) => {
      if (
        line.pdfText.toLowerCase().includes(q) ||
        line.simpleExplanation.toLowerCase().includes(q)
      ) {
        return true;
      }
      return line.wordMeanings.some(
        (wm) =>
          wm.word.toLowerCase().includes(q) ||
          wm.englishMeaning.toLowerCase().includes(q) ||
          wm.banglaMeaning.toLowerCase().includes(q) ||
          wm.similarWords.some((syn) => syn.toLowerCase().includes(q))
      );
    });

    if (matchingLines.length > 0) {
      results.push({
        ...section,
        lines: matchingLines,
      });
    } else if (sectionMatches) {
      results.push(section);
    }
  }

  return results;
}

/**
 * Ensures cached copies of the built-in seed deck in localStorage receive
 * newly added fields (such as lineByLineSections or updated glossary Bangla meanings)
 * without overwriting user-uploaded decks.
 */
export function mergeSeedDeckUpdates(
  storedDecks: StudyDeck[],
  latestSeedDeck: StudyDeck
): StudyDeck[] {
  const hasSeed = storedDecks.some((d) => d.id === latestSeedDeck.id);
  if (!hasSeed) {
    return [latestSeedDeck, ...storedDecks];
  }
  return storedDecks.map((deck) =>
    deck.id === latestSeedDeck.id ? latestSeedDeck : deck
  );
}
