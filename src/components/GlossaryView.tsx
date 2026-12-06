import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { GlossaryTerm } from '../types/study';
import { filterGlossary } from '../utils/studyLogic';
import { WordLookupCard } from './WordLookupCard';

interface GlossaryViewProps {
  terms: GlossaryTerm[];
  deckTitle: string;
  initialSearch?: string;
  jumpSeq?: number;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  terms,
  deckTitle,
  initialSearch = '',
  jumpSeq = 0,
}) => {
  const [query, setQuery] = useState(initialSearch);
  const [category, setCategory] = useState('All');
  const [externalLookup, setExternalLookup] = useState<{
    word: string;
    seq: number;
  } | null>(null);
  const lookupAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (jumpSeq > 0 && initialSearch) {
      setQuery(initialSearch);
      setCategory('All');
    }
  }, [jumpSeq, initialSearch]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(terms.map((t) => t.category)));
    return ['All', ...unique];
  }, [terms]);

  const filtered = useMemo(
    () => filterGlossary(terms, query, category),
    [terms, query, category]
  );

  const triggerUniversalLookup = (termToLookup: string) => {
    const cleaned = termToLookup.trim();
    if (!cleaned) return;
    setExternalLookup((prev) => ({
      word: cleaned,
      seq: (prev?.seq ?? 0) + 1,
    }));
    lookupAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section aria-labelledby="glossary-heading" className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Plain-English &amp; Bangla Technical Dictionary · {terms.length} PDF terms + Universal Lookup
          </p>
          <h2
            id="glossary-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Hard Words, Full Forms, Bangla Meanings &amp; Synonyms
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Look up any word or acronym—even terms outside this PDF—for its full form, Bangla meaning, and simpler English words, or filter extracted PDF terms below.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <label htmlFor="glossary-search" className="sr-only">
            Search glossary terms
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="glossary-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter PDF terms or acronyms (e.g. TEDs, CMM)..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear glossary search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live English <-> Bangla & Similar Words Lookup */}
      <div ref={lookupAnchorRef}>
        <WordLookupCard
          contextTitle={deckTitle}
          initialWord={initialSearch}
          jumpSeq={jumpSeq}
          externalLookup={externalLookup}
        />
      </div>

      {/* Interactive category filter bar */}
      <div
        role="group"
        aria-label="Filter glossary by category"
        className="flex flex-wrap items-center gap-1.5"
      >
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            {query.trim()
              ? `"${query.trim()}" is not in this PDF's extracted glossary`
              : 'No matching terms found in this category'}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {query.trim()
              ? 'Use the Universal Word & Acronym Dictionary above to get its Full Form, Bangla meaning, and simpler English words—even for topics outside this PDF.'
              : 'Try resetting your filters or searching another category.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {query.trim() && (
              <button
                type="button"
                onClick={() => triggerUniversalLookup(query)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700"
              >
                <span>Look up &ldquo;{query.trim()}&rdquo; in Universal Dictionary</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">
                    {item.category}
                  </span>
                  {item.symbol && (
                    <span className="font-mono text-xs font-medium text-sky-700">
                      {item.symbol}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {item.term}
                </h3>

                {item.fullForm && (
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    <span className="font-semibold text-slate-900">Full Form: </span>
                    {item.fullForm}
                  </p>
                )}

                {item.banglaMeaning && (
                  <p className="mt-1 text-sm font-medium text-sky-800">
                    বাংলা: {item.banglaMeaning}
                  </p>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {item.plainDefinition}
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <p className="text-slate-600">
                  <span className="font-semibold text-slate-900">Analogy: </span>
                  {item.analogy}
                </p>
                {item.similarWords && item.similarWords.length > 0 && (
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">
                      Similar words:{' '}
                    </span>
                    {item.similarWords.join(' · ')}
                  </p>
                )}
                <p className="font-mono text-xs leading-relaxed text-slate-500">
                  In PDF: {item.pdfExample}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
