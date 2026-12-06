import React from 'react';
import { Cloud, LogOut, Upload } from 'lucide-react';
import type { StudySectionTab } from '../types/study';

interface CloudUserSummary {
  displayName: string;
  email: string;
  photoURL?: string;
}

interface HeaderProps {
  activeTab: StudySectionTab;
  onSelectTab: (tab: StudySectionTab) => void;
  onOpenUpload: () => void;
  cloudUser: CloudUserSummary | null;
  isSigningIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: StudySectionTab; label: string }[] = [
  { id: 'concepts', label: 'Concepts' },
  { id: 'lines', label: 'Line-by-Line' },
  { id: 'lab', label: 'Visual Lab' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'videos', label: 'Videos' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenUpload,
  cloudUser,
  isSigningIn,
  onSignIn,
  onSignOut,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('concepts')}
          className="text-left text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          Axiom
        </button>

        {/* Zone 2: Single-line text nav links */}
        <nav
          aria-label="Study sections"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'text-sky-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-sky-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Cloud Sync + Primary Upload CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          {cloudUser ? (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <Cloud className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span
                className="hidden sm:inline max-w-[120px] truncate text-xs font-medium text-slate-700"
                title={cloudUser.email}
              >
                {cloudUser.displayName || cloudUser.email}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out of cloud sync"
                title="Sign out"
                className="rounded p-1 text-slate-500 transition-colors hover:bg-white hover:text-slate-900"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={isSigningIn}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Cloud className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
              <span>{isSigningIn ? 'Signing in...' : 'Cloud Sync'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenUpload}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Upload PDF</span>
          </button>
        </div>
      </div>

      {/* Mobile secondary nav strip (only below md) */}
      <nav
        aria-label="Mobile study sections"
        className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-sky-50 text-sky-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
