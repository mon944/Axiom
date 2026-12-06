import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  ChevronRight,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { LineItemKind, PdfLineSection } from '../types/study';
import { countLineReaderStats, filterLineSections } from '../utils/lineReader';

const ITEM_KIND_LABELS: Record<LineItemKind, string> = {
  paragraph: 'Text',
  bullet: 'Bullet Point',
  numbered: 'Numbered Item',
  'table-row': 'Table Row',
  formula: 'Formula',
  example: 'Worked Example',
  figure: 'Figure / Diagram',
  callout: 'Callout Box',
};

interface LineByLineViewProps {
  deckTitle: string;
  sourceFileName: string;
  sections: PdfLineSection[];
  readSectionIds: string[];
  onToggleSectionRead: (sectionId: string) => void;
  onJumpToWord: (word: string) => void;
  onOpenUpload: () => void;
}

export const LineByLineView: React.FC<LineByLineViewProps> = ({
  deckTitle,
  sourceFileName,
  sections,
  readSectionIds,
  onToggleSectionRead,
  onJumpToWord,
  onOpenUpload,
}) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const stats = useMemo(() => countLineReaderStats(sections), [sections]);

  const filteredSections = useMemo(
    () => filterLineSections(sections, selectedSectionId, query),
    [sections, selectedSectionId, query]
  );

  const readCount = useMemo(
    () => sections.filter((s) => readSectionIds.includes(s.id)).length,
    [sections, readSectionIds]
  );

  if (sections.length === 0) {
    return (
      <section aria-labelledby="lines-empty-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            Line-by-Line PDF Reader · {sourceFileName}
          </p>
          <h2
            id="lines-empty-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Line-by-Line PDF Guide
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Line-by-line notes were not generated for this older study deck yet.
          </p>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-slate-600">
            Re-upload your PDF to automatically generate every section line by line with side-by-side explanations, Bangla word meanings, and simple topic summaries.
          </p>
          <button
            type="button"
            onClick={onOpenUpload}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload PDF to Generate</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="lines-heading" className="space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Line-by-Line PDF Guide ·{' '}
            <span className="tabular-nums">{stats.totalSections}</span> topics ·{' '}
            <span className="tabular-nums">{stats.totalLines}</span> PDF lines ·{' '}
            <span className="tabular-nums">{readCount}/{stats.totalSections}</span> topics read
          </p>
          <h2
            id="lines-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Line-by-Line PDF Reader &amp; Simple Summaries
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Follow <span className="font-medium text-slate-800">{deckTitle}</span> strictly in PDF order: each original line appears on the left with its plain explanation and English/Bangla word meanings right beside it, followed by a simple summary of the topic.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <label htmlFor="line-reader-search" className="sr-only">
            Filter lines, explanations, or Bangla meanings
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="line-reader-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter lines, words, or বাংলা..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear line search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Topic Selector */}
      <div
        role="group"
        aria-label="Select PDF topic section"
        className="flex flex-wrap items-center gap-1.5"
      >
        <button
          type="button"
          onClick={() => setSelectedSectionId('all')}
          className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            selectedSectionId === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          All Topics ({sections.length})
        </button>

        {sections.map((section) => {
          const isActive = selectedSectionId === section.id;
          const isRead = readSectionIds.includes(section.id);
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => setSelectedSectionId(section.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-sky-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {isRead && (
                <Check
                  className={`h-3 w-3 ${isActive ? 'text-sky-200' : 'text-emerald-600'}`}
                  aria-hidden="true"
                />
              )}
              <span>{section.sectionNumber}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Empty State */}
      {filteredSections.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching PDF lines found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your filter or switching back to All Topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedSectionId('all');
            }}
            className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Reset Line Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map((section) => {
            const isRead = readSectionIds.includes(section.id);
            const fullIndex = sections.findIndex((s) => s.id === section.id);
            const nextSection =
              fullIndex >= 0 && fullIndex + 1 < sections.length
                ? sections[fullIndex + 1]
                : null;

            return (
              <article
                key={section.id}
                aria-labelledby={`topic-heading-${section.id}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {/* Section Header */}
                <div className="flex flex-col gap-3 border-b border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-sky-700">
                        {section.sectionNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{section.pageRange}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {section.lines.length} PDF lines
                      </span>
                    </div>
                    <h3
                      id={`topic-heading-${section.id}`}
                      className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
                    >
                      {section.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSectionRead(section.id)}
                    aria-pressed={isRead}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isRead
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 ${
                        isRead ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isRead ? 'Topic Read' : 'Mark Topic Read'}</span>
                  </button>
                </div>

                {/* Desktop 2-Column Header */}
                <div className="hidden lg:grid lg:grid-cols-12 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <div className="lg:col-span-5 px-6 py-2.5">
                    Original PDF Text (Line by Line)
                  </div>
                  <div className="lg:col-span-7 border-l border-slate-200 px-6 py-2.5">
                    Plain Explanation &amp; Word Meanings Beside It
                  </div>
                </div>

                {/* Line-by-Line Rows */}
                <div>
                  {section.lines.map((line) => {
                    const kindLabel = line.itemKind
                      ? ITEM_KIND_LABELS[line.itemKind]
                      : null;
                    const isBulletOrNumbered =
                      line.itemKind === 'bullet' || line.itemKind === 'numbered';
                    const isFormulaOrExample =
                      line.itemKind === 'formula' || line.itemKind === 'example';

                    return (
                      <div
                        key={line.id}
                        className="grid grid-cols-1 border-b border-slate-200 lg:grid-cols-12"
                      >
                        {/* Left Column: Exact PDF Line */}
                        <div
                          className={`p-5 sm:px-6 lg:col-span-5 ${
                            line.itemKind === 'callout'
                              ? 'bg-amber-50/50'
                              : 'bg-slate-50/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                            <span className="font-mono text-sky-800">
                              Line {String(line.lineNumber).padStart(2, '0')}
                              {kindLabel && kindLabel !== 'Text' && (
                                <span className="text-slate-500 font-sans">
                                  {' '}
                                  · {kindLabel}
                                </span>
                              )}
                            </span>
                            <span className="font-mono tabular-nums">
                              Page {line.pageNumber}
                            </span>
                          </div>
                          <p
                            className={`mt-2 text-sm leading-relaxed text-slate-900 ${
                              isBulletOrNumbered
                                ? 'pl-2 font-medium'
                                : isFormulaOrExample
                                  ? 'rounded-lg border border-slate-200/80 bg-white px-3 py-2 font-medium'
                                  : 'font-medium'
                            }`}
                          >
                            {line.pdfText}
                          </p>
                        </div>

                      {/* Right Column: Simple Explanation + Word Meanings Beside It */}
                      <div className="space-y-4 bg-white p-5 sm:px-6 lg:col-span-7 lg:border-l lg:border-slate-200">
                        <div>
                          <span className="block text-xs font-semibold text-slate-500">
                            Simple Explanation
                          </span>
                          <p className="mt-1 text-sm leading-relaxed text-slate-800">
                            {line.simpleExplanation}
                          </p>
                        </div>

                        {line.wordMeanings.length > 0 && (
                          <div className="space-y-2 border-t border-slate-100 pt-3">
                            <span className="block text-xs font-semibold text-slate-500">
                              Word Meanings &amp; বাংলা
                            </span>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {line.wordMeanings.map((wm) => (
                                <div
                                  key={`${line.id}-${wm.word}`}
                                  className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/70 p-3"
                                >
                                  <div>
                                    <div className="flex items-baseline justify-between gap-2">
                                      <span className="text-sm font-semibold text-slate-900">
                                        {wm.word}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => onJumpToWord(wm.word)}
                                        className="text-[11px] font-medium text-sky-700 hover:underline whitespace-nowrap shrink-0"
                                      >
                                        Look up →
                                      </button>
                                    </div>
                                    <p className="mt-0.5 text-xs font-medium text-sky-800">
                                      বাংলা: {wm.banglaMeaning}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                                      {wm.englishMeaning}
                                    </p>
                                  </div>
                                  {wm.similarWords.length > 0 && (
                                    <p className="mt-1.5 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-500">
                                      <span className="font-medium text-slate-700">
                                        Similar:{' '}
                                      </span>
                                      {wm.similarWords.join(' · ')}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                  })}
                </div>

                {/* Simple-Language Topic Summary */}
                <div className="bg-sky-50/60 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
                    <Sparkles className="h-4 w-4 text-sky-600" aria-hidden="true" />
                    <span>
                      Simple Summary of {section.sectionNumber}: {section.title}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                    {section.simpleTopicSummary}
                  </p>

                  {section.banglaTopicSummary && (
                    <p className="mt-2.5 rounded-lg border border-sky-200/70 bg-white/80 px-4 py-2.5 text-sm leading-relaxed font-medium text-sky-900">
                      সহজ বাংলায় সারসংক্ষেপ: {section.banglaTopicSummary}
                    </p>
                  )}

                  {section.keyTakeaways.length > 0 && (
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <span className="block text-xs font-semibold text-slate-600">
                          Key Points to Remember
                        </span>
                        <ul className="mt-1.5 space-y-1">
                          {section.keyTakeaways.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                            >
                              <BookOpenCheck
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {selectedSectionId !== 'all' && nextSection && (
                        <button
                          type="button"
                          onClick={() => setSelectedSectionId(nextSection.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
                        >
                          <span>Next: {nextSection.sectionNumber}</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
