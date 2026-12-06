export interface ConceptModule {
  id: string;
  number: string;
  title: string;
  sectionRef: string;
  tldr: string;
  plainExplanation: string;
  analogy: string;
  formulaOrRule?: string;
  commonMistake: string;
  hardWords: string[];
}

export interface Flashcard {
  id: string;
  topic: string;
  front: string;
  back: string;
  memoryHook: string;
  sourceRef: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  fullForm?: string;
  aliases?: string[];
  symbol?: string;
  category: string;
  plainDefinition: string;
  analogy: string;
  pdfExample: string;
  banglaMeaning?: string;
  similarWords?: string[];
}

export interface WordLookupResult {
  word: string;
  fullForm?: string;
  partOfSpeech: string;
  banglaMeaning: string;
  banglaPronunciation: string;
  banglaExplanation: string;
  simpleEnglishDefinition: string;
  similarEnglishWords: string[];
  exampleSentence: string;
}

export interface DynamicDiagramStep {
  title: string;
  caption: string;
  highlightFactor: number;
}

export interface DynamicDiagramConfig {
  id: string;
  title: string;
  subtitle: string;
  kind: 'slider-curve' | 'step-flow' | 'zone-ratio' | 'force-balance';
  controlLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  outputLabel: string;
  outputUnit: string;
  formulaDescription: string;
  steps: DynamicDiagramStep[];
  takeaway: string;
}

export interface YoutubeResource {
  id: string;
  title: string;
  channel: string;
  topicMatch: string;
  whyWatch: string;
  url: string;
  isDirectVideo: boolean;
  durationHint: string;
}

export type LineItemKind =
  | 'paragraph'
  | 'bullet'
  | 'numbered'
  | 'table-row'
  | 'formula'
  | 'example'
  | 'figure'
  | 'callout';

export interface LineWordMeaning {
  word: string;
  englishMeaning: string;
  banglaMeaning: string;
  similarWords: string[];
}

export interface PdfLineEntry {
  id: string;
  lineNumber: number;
  pageNumber: number;
  itemKind?: LineItemKind;
  pdfText: string;
  simpleExplanation: string;
  wordMeanings: LineWordMeaning[];
}

export interface PdfLineSection {
  id: string;
  sectionNumber: string;
  title: string;
  pageRange: string;
  lines: PdfLineEntry[];
  simpleTopicSummary: string;
  banglaTopicSummary: string;
  keyTakeaways: string[];
}

export interface StudyDeck {
  id: string;
  title: string;
  domain: string;
  sourceFileName: string;
  pageCount: number;
  readMinutes: number;
  bigPicture: string;
  pillars: { title: string; summary: string }[];
  concepts: ConceptModule[];
  flashcards: Flashcard[];
  glossary: GlossaryTerm[];
  videos: YoutubeResource[];
  builtInLabId?: 'iso-gps';
  dynamicDiagrams?: DynamicDiagramConfig[];
  lineByLineSections?: PdfLineSection[];
  createdAt: string;
}

export type StudySectionTab =
  | 'concepts'
  | 'lines'
  | 'lab'
  | 'flashcards'
  | 'glossary'
  | 'videos';

export type CardMasteryStatus = 'unseen' | 'review' | 'known';

export interface DeckProgress {
  understoodConceptIds: string[];
  cardMastery: Record<string, CardMasteryStatus>;
  readLineSectionIds?: string[];
}
