import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, Loader2, Upload, X } from 'lucide-react';
import { validatePdfFile } from '../utils/studyLogic';
import type { StudyDeck } from '../types/study';

interface UploadPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeckCreated: (deck: StudyDeck) => void;
  onResetSample: () => void;
}

const ANALYSIS_STAGES = [
  'Reading engineering PDF pages and equations',
  'Translating dense theory into plain English & analogies',
  'Building flashcards, glossary terms, and interactive figures',
  'Finding matching YouTube engineering walkthroughs',
];

export const UploadPdfModal: React.FC<UploadPdfModalProps> = ({
  isOpen,
  onClose,
  onDeckCreated,
  onResetSample,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading) {
      setStageIndex(0);
      return;
    }
    const timer = window.setInterval(() => {
      setStageIndex((prev) =>
        prev < ANALYSIS_STAGES.length - 1 ? prev + 1 : prev
      );
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  const handleFileSelection = (file: File | undefined | null) => {
    if (!file) return;
    const validation = validatePdfFile(file);
    if (!validation.valid) {
      setError(validation.error ?? 'Invalid PDF file.');
      setSelectedFile(null);
      return;
    }
    setError(null);
    setSelectedFile(file);
  };

  const handleAnalyzeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select a PDF document before generating your study deck.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('pdf', selectedFile);

      const response = await fetch('/api/analyze-pdf', {
        method: 'POST',
        body: formData,
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          payload.error || `Upload failed with status ${response.status}`
        );
      }

      if (!payload.deck) {
        throw new Error('Server returned an incomplete study deck.');
      }

      onDeckCreated(payload.deck as StudyDeck);
      setSelectedFile(null);
      onClose();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Unable to analyze this PDF.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="upload-modal-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Upload Engineering PDF
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Automatically extract plain-English summaries, flashcards, word definitions, interactive figures, and YouTube guides.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close upload dialog"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleAnalyzeSubmit} className="mt-6 space-y-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!isLoading) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (!isLoading) {
                handleFileSelection(e.dataTransfer.files?.[0]);
              }
            }}
            className={`rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
              isDragging
                ? 'border-sky-500 bg-sky-50'
                : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
            }`}
          >
            <input
              ref={fileInputRef}
              id="pdf-upload-input"
              type="file"
              accept="application/pdf,.pdf"
              className="sr-only"
              disabled={isLoading}
              onChange={(e) => handleFileSelection(e.target.files?.[0])}
            />

            {selectedFile ? (
              <div className="flex flex-col items-center">
                <FileText className="h-9 w-9 text-sky-600" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  {selectedFile.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Ready to process
                </p>
                {!isLoading && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 text-xs font-medium text-sky-700 hover:underline"
                  >
                    Choose a different PDF
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <Upload className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-800">
                  Drag and drop your PDF here
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Lecture notes, standards compendiums, research papers (up to 25 MB)
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Browse PDF File
                </button>
              </div>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {isLoading && (
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-sky-900">
                <Loader2 className="h-4 w-4 animate-spin text-sky-600" aria-hidden="true" />
                <span>Generating your study workspace...</span>
              </div>
              <ul className="mt-3 space-y-2">
                {ANALYSIS_STAGES.map((stage, idx) => {
                  const done = idx < stageIndex;
                  const active = idx === stageIndex;
                  return (
                    <li
                      key={stage}
                      className={`flex items-center gap-2 text-xs ${
                        done
                          ? 'text-emerald-700'
                          : active
                            ? 'font-medium text-sky-900'
                            : 'text-slate-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          done
                            ? 'text-emerald-600'
                            : active
                              ? 'text-sky-600'
                              : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{stage}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => {
                onResetSample();
                onClose();
              }}
              className="text-left text-xs font-medium text-slate-500 hover:text-slate-900 disabled:opacity-40"
            >
              Load pre-built ISO GPS sample
            </button>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={isLoading}
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || !selectedFile}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? 'Analyzing PDF...' : 'Generate Study Guide'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
