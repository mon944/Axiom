import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import type { CardMasteryStatus, Flashcard } from '../types/study';
import { filterFlashcards } from '../utils/studyLogic';

interface FlashcardsViewProps {
  cards: Flashcard[];
  masteryMap: Record<string, CardMasteryStatus>;
  onRateCard: (cardId: string, status: CardMasteryStatus) => void;
  onResetMastery: () => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  cards,
  masteryMap,
  onRateCard,
  onResetMastery,
}) => {
  const [filter, setFilter] = useState<'all' | 'review' | 'known' | 'unseen'>('all');
  const [topic, setTopic] = useState('All');
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const topics = useMemo(() => {
    return ['All', ...Array.from(new Set(cards.map((c) => c.topic)))];
  }, [cards]);

  const filteredCards = useMemo(() => {
    const base = filterFlashcards(cards, masteryMap, filter, topic);
    if (!shuffleOrder) return base;
    const orderIdx = new Map(shuffleOrder.map((id, i) => [id, i]));
    return [...base].sort(
      (a, b) => (orderIdx.get(a.id) ?? 0) - (orderIdx.get(b.id) ?? 0)
    );
  }, [cards, masteryMap, filter, topic, shuffleOrder]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [filter, topic]);

  const safeIndex =
    filteredCards.length > 0
      ? Math.min(currentIndex, filteredCards.length - 1)
      : 0;
  const activeCard = filteredCards[safeIndex];

  const knownCount = cards.filter((c) => masteryMap[c.id] === 'known').length;
  const reviewCount = cards.filter((c) => masteryMap[c.id] === 'review').length;

  const handleShuffle = () => {
    const ids = cards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRateAndAdvance = (status: 'review' | 'known') => {
    if (!activeCard) return;
    onRateCard(activeCard.id, status);
    setIsFlipped(false);
    if (safeIndex < filteredCards.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  return (
    <section aria-labelledby="flashcards-heading" className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 tabular-nums">
            Active Recall Deck · {knownCount} mastered · {reviewCount} needs review · {cards.length} total
          </p>
          <h2
            id="flashcards-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Interactive Retention Flashcards
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="flashcard-topic-select" className="sr-only">
            Filter flashcards by topic
          </label>
          <select
            id="flashcard-topic-select"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-sky-600 focus:outline-none"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                Topic: {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shuffle</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetMastery();
              setFilter('all');
              setTopic('All');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter flashcards by study status"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          {(
            [
              { id: 'all', label: 'All Cards' },
              { id: 'unseen', label: 'Unseen' },
              { id: 'review', label: 'Needs Review' },
              { id: 'known', label: 'Mastered' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredCards.length > 0 && (
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
            Card {safeIndex + 1} of {filteredCards.length}
          </span>
        )}
      </div>

      {!activeCard ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-900">
            No flashcards in this filter
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Switch back to All Cards to continue studying.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setTopic('All');
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Interactive Flip Card */}
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-label={
                isFlipped
                  ? 'Flashcard answer shown. Click to flip back to question.'
                  : 'Flashcard question shown. Click to flip to reveal answer.'
              }
              className="group relative block h-80 w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 sm:h-96"
            >
              <div
                className={`relative h-full w-full transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs backface-hidden sm:p-10">
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span>
                      {activeCard.topic} · {activeCard.sourceRef}
                    </span>
                    <span className="font-medium text-sky-700">
                      Question · Click to Flip
                    </span>
                  </div>

                  <div className="my-auto py-4">
                    <p className="text-xl font-semibold leading-snug text-slate-900 sm:text-2xl [text-wrap:balance]">
                      {activeCard.front}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>
                      Status:{' '}
                      <strong className="font-medium text-slate-800">
                        {masteryMap[activeCard.id] === 'known'
                          ? 'Mastered'
                          : masteryMap[activeCard.id] === 'review'
                            ? 'Needs Review'
                            : 'Not Rated Yet'}
                      </strong>
                    </span>
                    <span>Tap card to reveal answer</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-sky-200 bg-slate-900 p-7 text-white shadow-xs backface-hidden rotate-y-180 sm:p-10">
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-300">
                    <span>
                      {activeCard.topic} · {activeCard.sourceRef}
                    </span>
                    <span className="font-medium text-sky-300">
                      Answer · Click to Flip Back
                    </span>
                  </div>

                  <div className="my-auto space-y-4 py-3">
                    <p className="text-lg font-medium leading-relaxed text-white sm:text-xl">
                      {activeCard.back}
                    </p>
                    <p className="rounded-lg bg-slate-800 px-4 py-2.5 text-xs leading-relaxed text-sky-200">
                      <strong className="font-semibold text-white">
                        Memory Hook:{' '}
                      </strong>
                      {activeCard.memoryHook}
                    </p>
                  </div>

                  <div className="border-t border-slate-800 pt-4 text-xs text-slate-400">
                    Rate your recall below to track retention
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Controls below card */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIndex((prev) =>
                    prev > 0 ? prev - 1 : filteredCards.length - 1
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIndex((prev) =>
                    prev < filteredCards.length - 1 ? prev + 1 : 0
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleRateAndAdvance('review')}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
              >
                <span>Needs Review</span>
              </button>
              <button
                type="button"
                onClick={() => handleRateAndAdvance('known')}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Got It</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
