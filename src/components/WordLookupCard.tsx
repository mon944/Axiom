import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Languages, Loader2, Search } from 'lucide-react';
import type { WordLookupResult } from '../types/study';
import {
  findSeedWordDefinition,
  validateWordLookupInput,
} from '../utils/wordLookup';

interface WordLookupCardProps {
  contextTitle: string;
  initialWord?: string;
  jumpSeq?: number;
  externalLookup?: { word: string; seq: number } | null;
}

const QUICK_WORDS = [
  'TEDs',
  'CMM',
  'Tolerance',
  'Ambiguity',
  'Circumscribed',
  'Orthogonal',
  'Immobilization',
];

export const WordLookupCard: React.FC<WordLookupCardProps> = ({
  contextTitle,
  initialWord = '',
  jumpSeq = 0,
  externalLookup = null,
}) => {
  const [wordInput, setWordInput] = useState(initialWord);
  const [result, setResult] = useState<WordLookupResult | null>(() =>
    initialWord ? findSeedWordDefinition(initialWord) : findSeedWordDefinition('Tolerance')
  );
  const [cache, setCache] = useState<Record<string, WordLookupResult>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const performLookup = async (rawQuery: string) => {
    const validation = validateWordLookupInput(rawQuery);
    if (!validation.valid) {
      setError(validation.error ?? 'Enter a word to look up.');
      return;
    }

    const query = validation.cleaned;
    setWordInput(query);
    setError(null);

    const cacheKey = query.toLowerCase();
    if (cache[cacheKey]) {
      setResult(cache[cacheKey]);
      return;
    }

    const seedMatch = findSeedWordDefinition(query);
    if (seedMatch) {
      setResult(seedMatch);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/define-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: query, contextTitle }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || `Lookup failed (${response.status})`);
      }
      if (!payload.definition) {
        throw new Error('Could not retrieve definition for that word.');
      }
      const def = payload.definition as WordLookupResult;
      setResult(def);
      setCache((prev) => ({ ...prev, [cacheKey]: def }));
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Unable to look up that word right now.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialWord) {
      void performLookup(initialWord);
    }
  }, [initialWord, jumpSeq]);

  useEffect(() => {
    if (externalLookup?.word) {
      void performLookup(externalLookup.word);
    }
  }, [externalLookup?.seq]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(wordInput);
  };

  return (
    <section
      aria-labelledby="word-lookup-heading"
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-700">
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span>Word Translator &amp; Synonym Finder · English ↔ বাংলা</span>
          </div>
          <h3
            id="word-lookup-heading"
            className="mt-1 text-lg font-bold tracking-tight text-slate-900"
          >
            Find Bangla Meaning, Simple Definition &amp; Similar English Words
          </h3>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto"
        >
          <div className="relative flex-1 sm:w-72">
            <label htmlFor="bangla-word-input" className="sr-only">
              Enter any difficult English word
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="bangla-word-input"
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              placeholder="Type any word or acronym (e.g. TEDs, enthalpy, PID)..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Looking up...</span>
              </>
            ) : (
              <>
                <span>Look Up Word</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Quick sample words */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-medium text-slate-500 mr-1">Try words:</span>
        {QUICK_WORDS.map((word) => (
          <button
            key={word}
            type="button"
            onClick={() => void performLookup(word)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              result?.word.toLowerCase() === word.toLowerCase()
                ? 'border-sky-600 bg-sky-50 text-sky-800'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
            }`}
          >
            {word}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="mt-5 grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 lg:grid-cols-12">
          {/* Bangla Meaning Column */}
          <div className="space-y-2.5 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-xl font-bold text-slate-900">{result.word}</h4>
              <span className="font-mono text-xs text-slate-500">
                {result.partOfSpeech}
              </span>
            </div>

            {result.fullForm && result.fullForm.trim() && (
              <p className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Full Form: </span>
                {result.fullForm}
              </p>
            )}

            <div className="rounded-lg border border-sky-200 bg-white p-3.5">
              <span className="block text-xs font-medium text-sky-700">
                বাংলা অর্থ (Bangla Meaning)
              </span>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                {result.banglaMeaning}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                Pronunciation: {result.banglaPronunciation}
              </p>
              <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-700">
                {result.banglaExplanation}
              </p>
            </div>
          </div>

          {/* Simple English Definition & Similar Words Column */}
          <div className="flex flex-col justify-between space-y-4 lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-5">
            <div>
              <span className="block text-xs font-semibold text-slate-500">
                Simple English Definition
              </span>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {result.simpleEnglishDefinition}
              </p>
              <p className="mt-2 text-xs italic text-slate-600">
                Example: &ldquo;{result.exampleSentence}&rdquo;
              </p>
            </div>

            <div className="border-t border-slate-200/80 pt-3">
              <span className="block text-xs font-semibold text-slate-500">
                Similar / Simpler English Words (click any to look up)
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.similarEnglishWords.map((syn) => (
                  <button
                    key={syn}
                    type="button"
                    onClick={() => void performLookup(syn)}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-700"
                  >
                    {syn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
