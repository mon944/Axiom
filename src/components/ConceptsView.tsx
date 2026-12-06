import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronRight, Cloud, ExternalLink, Trash2, X } from 'lucide-react';
import type { GlossaryTerm, StudyDeck, StudySectionTab } from '../types/study';

interface CloudSyncBannerProps {
  signedInEmail?: string | null;
  isSyncing: boolean;
  syncError?: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

interface ConceptsViewProps {
  deck: StudyDeck;
  allDecks: StudyDeck[];
  understoodIds: string[];
  overallPercent: number;
  cardsKnown: number;
  seedDeckId: string;
  cloudSync: CloudSyncBannerProps;
  onSelectDeck: (deckId: string) => void;
  onDeleteDeck: (deckId: string) => void;
  onToggleUnderstood: (conceptId: string) => void;
  onNavigateTab: (tab: StudySectionTab) => void;
  onJumpToGlossaryTerm: (termText: string) => void;
}

export const ConceptsView: React.FC<ConceptsViewProps> = ({
  deck,
  allDecks,
  understoodIds,
  overallPercent,
  cardsKnown,
  seedDeckId,
  cloudSync,
  onSelectDeck,
  onDeleteDeck,
  onToggleUnderstood,
  onNavigateTab,
  onJumpToGlossaryTerm,
}) => {
  const [activeTermState, setActiveTermState] = useState<{
    conceptId: string;
    term: GlossaryTerm;
  } | null>(null);

  const glossaryMap = useMemo(() => {
    const map = new Map<string, GlossaryTerm>();
    deck.glossary.forEach((item) => map.set(item.id, item));
    return map;
  }, [deck.glossary]);

  const isBuiltinSample =
    deck.sourceFileName === 'ISOGPSGDTAcademicReference_perfect__c123c6d1.pdf';

  return (
    <div className="space-y-10">
      {/* Document Summary Header */}
      <section aria-labelledby="deck-title" className="border-b border-slate-200 pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{deck.domain}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{deck.pageCount} pages</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{deck.readMinutes} min study guide</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-600">{deck.sourceFileName}</span>
            </div>

            <h1
              id="deck-title"
              className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]"
            >
              {deck.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {deck.bigPicture}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('lab')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0"
              >
                <span>Open Interactive Visual Lab</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('lines')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Read Line-by-Line</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('flashcards')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Practice {deck.flashcards.length} Flashcards</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('glossary')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Bangla &amp; Word Lookup</span>
              </button>
              {isBuiltinSample && (
                <a
                  href="/assets/aistudio/ISOGPSGDTAcademicReference_perfect__c123c6d1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-sky-700 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View Source PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Study Progress & Deck Switcher */}
          <aside className="w-full rounded-xl border border-slate-200 bg-white p-5 lg:w-80 shrink-0">
            {allDecks.length > 1 && (
              <div className="mb-4 border-b border-slate-100 pb-4">
                <label
                  htmlFor="deck-switcher"
                  className="block text-xs font-medium text-slate-500"
                >
                  Active Document Deck ({allDecks.length})
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <select
                    id="deck-switcher"
                    value={deck.id}
                    onChange={(e) => onSelectDeck(e.target.value)}
                    className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-sky-600 focus:outline-none"
                  >
                    {allDecks.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                  {deck.id !== seedDeckId && (
                    <button
                      type="button"
                      onClick={() => onDeleteDeck(deck.id)}
                      aria-label={`Delete saved PDF "${deck.title}"`}
                      title="Delete saved PDF deck"
                      className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-500">
                Study Mastery
              </span>
              <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {overallPercent}%
              </span>
            </div>

            <div
              aria-hidden="true"
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs">
              <div>
                <dt className="text-slate-500">Concepts Understood</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {understoodIds.length} / {deck.concepts.length}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Cards Mastered</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {cardsKnown} / {deck.flashcards.length}
                </dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-slate-100 pt-4">
              {cloudSync.signedInEmail ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                      <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {cloudSync.isSyncing ? 'Syncing to cloud...' : 'Saved & synced to cloud'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={cloudSync.onSignOut}
                      className="text-slate-500 hover:text-slate-900 hover:underline"
                    >
                      Sign out
                    </button>
                  </div>
                  <p className="truncate text-[11px] text-slate-500">
                    {cloudSync.signedInEmail}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs leading-relaxed text-slate-600">
                    Saved in this browser only. Sign in with Google to sync uploaded PDFs &amp; progress across devices.
                  </p>
                  <button
                    type="button"
                    onClick={cloudSync.onSignIn}
                    disabled={cloudSync.isSyncing}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50"
                  >
                    <Cloud className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                    <span>
                      {cloudSync.isSyncing ? 'Connecting...' : 'Sign in with Google to Sync'}
                    </span>
                  </button>
                </div>
              )}

              {cloudSync.syncError && (
                <p role="alert" className="mt-2 text-xs text-red-700">
                  {cloudSync.syncError}
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* 3 Foundational Pillars */}
        {deck.pillars.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {deck.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h2 className="text-sm font-semibold text-slate-900">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Concept Breakdowns */}
      <section aria-labelledby="concepts-list-heading" className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2
            id="concepts-list-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
          >
            Plain-English Concept Breakdown
          </h2>
          <span className="text-xs text-slate-500">
            Click any highlighted term for an instant definition
          </span>
        </div>

        <div className="space-y-5">
          {deck.concepts.map((concept) => {
            const isUnderstood = understoodIds.includes(concept.id);
            const linkedTerms = concept.hardWords
              .map((id) => glossaryMap.get(id))
              .filter((t): t is GlossaryTerm => Boolean(t));

            return (
              <article
                key={concept.id}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono text-sky-700">
                        {concept.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{concept.sectionRef}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900">
                      {concept.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleUnderstood(concept.id)}
                    aria-pressed={isUnderstood}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isUnderstood
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 ${
                        isUnderstood ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isUnderstood ? 'Understood' : 'Mark Understood'}</span>
                  </button>
                </div>

                {/* TLDR */}
                <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm font-medium leading-relaxed text-slate-900">
                  {concept.tldr}
                </p>

                {/* Plain English & Analogy */}
                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-3">
                    <h4 className="text-xs font-semibold text-slate-500">
                      In Plain English
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {concept.plainExplanation}
                    </p>
                    {concept.formulaOrRule && (
                      <div className="pt-2">
                        <span className="block text-xs font-semibold text-slate-500">
                          Key Rule / Formula
                        </span>
                        <code className="mt-1.5 block overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-900">
                          {concept.formulaOrRule}
                        </code>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-4 border-t border-slate-100 pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500">
                        Everyday Analogy
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {concept.analogy}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-amber-700">
                        Watch Out For
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {concept.commonMistake}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clickable Hard Words */}
                {linkedTerms.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mr-1">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hard words here:</span>
                      </span>
                      {linkedTerms.map((term) => {
                        const isSelected =
                          activeTermState?.conceptId === concept.id &&
                          activeTermState.term.id === term.id;
                        return (
                          <button
                            key={term.id}
                            type="button"
                            onClick={() =>
                              setActiveTermState(
                                isSelected ? null : { conceptId: concept.id, term }
                              )
                            }
                            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              isSelected
                                ? 'border-sky-600 bg-sky-50 text-sky-800'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-sky-700'
                            }`}
                          >
                            {term.term}
                          </button>
                        );
                      })}
                    </div>

                    {activeTermState?.conceptId === concept.id && (
                      <div
                        role="region"
                        aria-label={`Definition of ${activeTermState.term.term}`}
                        className="rounded-lg border border-sky-200 bg-sky-50/80 p-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-xs font-medium text-sky-800">
                              <span>
                                Quick Definition · {activeTermState.term.category}
                              </span>
                              {activeTermState.term.symbol && (
                                <span className="font-mono">
                                  · {activeTermState.term.symbol}
                                </span>
                              )}
                            </div>
                            <h4 className="mt-1 text-base font-semibold text-slate-900">
                              {activeTermState.term.term}
                            </h4>
                            {activeTermState.term.fullForm && (
                              <p className="mt-0.5 text-xs font-medium text-slate-600">
                                <span className="font-semibold text-slate-900">
                                  Full Form:{' '}
                                </span>
                                {activeTermState.term.fullForm}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveTermState(null)}
                            aria-label="Close definition"
                            className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-slate-900"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-800">
                          {activeTermState.term.plainDefinition}
                        </p>
                        {activeTermState.term.banglaMeaning && (
                          <p className="mt-2 text-sm font-medium text-sky-900">
                            বাংলা অর্থ: {activeTermState.term.banglaMeaning}
                          </p>
                        )}
                        {activeTermState.term.similarWords &&
                          activeTermState.term.similarWords.length > 0 && (
                            <p className="mt-1 text-xs text-slate-700">
                              <span className="font-semibold text-slate-900">
                                Similar words:{' '}
                              </span>
                              {activeTermState.term.similarWords.join(' · ')}
                            </p>
                          )}
                        <div className="mt-3 flex flex-col gap-2 border-t border-sky-200/70 pt-2.5 text-xs text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                          <p>
                            <span className="font-semibold text-slate-900">
                              Analogy:{' '}
                            </span>
                            {activeTermState.term.analogy}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onJumpToGlossaryTerm(activeTermState.term.term)
                            }
                            className="font-medium text-sky-700 hover:underline whitespace-nowrap shrink-0"
                          >
                            Open in full glossary →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
