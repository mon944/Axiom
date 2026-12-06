import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import type { DynamicDiagramConfig } from '../types/study';

interface DynamicVisualLabProps {
  diagrams: DynamicDiagramConfig[];
  deckTitle: string;
}

export const DynamicVisualLab: React.FC<DynamicVisualLabProps> = ({
  diagrams,
  deckTitle,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const diagram = diagrams[selectedIdx];

  if (!diagram) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-base font-semibold text-slate-900">
          No interactive diagrams available for this document
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Upload an engineering PDF to automatically generate interactive animated figures.
        </p>
      </div>
    );
  }

  return (
    <section aria-labelledby="dynamic-lab-heading" className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Interactive Concept Figures · {deckTitle}
          </p>
          <h2
            id="dynamic-lab-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Visual Simulation Lab
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {diagrams.map((d, idx) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                idx === selectedIdx
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              0{idx + 1}. {d.title}
            </button>
          ))}
        </div>
      </div>

      <SingleDynamicDiagram key={diagram.id} diagram={diagram} />
    </section>
  );
};

const SingleDynamicDiagram: React.FC<{ diagram: DynamicDiagramConfig }> = ({
  diagram,
}) => {
  const [value, setValue] = useState(diagram.defaultValue);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const safeSpan = Math.max(0.0001, diagram.max - diagram.min);
  const norm = Math.min(1, Math.max(0, (value - diagram.min) / safeSpan));

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        const next = (prev + 1) % Math.max(1, diagram.steps.length);
        const factor = diagram.steps[next]?.highlightFactor ?? 0.5;
        setValue(Number((diagram.min + factor * safeSpan).toFixed(2)));
        return next;
      });
    }, 1600);
    return () => window.clearInterval(timer);
  }, [isPlaying, diagram, safeSpan]);

  const activeStep = diagram.steps[stepIdx] ?? diagram.steps[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {diagram.title}
            </h3>
            <p className="text-xs text-slate-500">{diagram.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Animate</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                const next = (stepIdx + 1) % Math.max(1, diagram.steps.length);
                setStepIdx(next);
                const factor = diagram.steps[next]?.highlightFactor ?? 0.5;
                setValue(Number((diagram.min + factor * safeSpan).toFixed(2)));
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setValue(diagram.defaultValue);
                setStepIdx(0);
              }}
              aria-label="Reset animation"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Animated Interactive SVG Stage */}
        <div className="mt-4">
          <svg
            viewBox="0 0 360 220"
            className="h-64 w-full rounded-lg border border-slate-100 bg-slate-50"
            role="img"
            aria-label={diagram.title}
          >
            {/* Coordinate grid */}
            <line x1="36" y1="185" x2="330" y2="185" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="36" y1="25" x2="36" y2="185" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Curve / Flow / Force representation based on normalized slider */}
            <path
              d="M 36 175 Q 160 155 320 45"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <path
              d={`M 36 175 Q ${36 + norm * 124} ${175 - norm * 20} ${36 + norm * 284} ${175 - Math.pow(norm, 1.35) * 130}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
            />
            <circle
              cx={36 + norm * 284}
              cy={175 - Math.pow(norm, 1.35) * 130}
              r="8"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            {/* Bar indicator */}
            <rect
              x="275"
              y={185 - Math.max(12, norm * 135)}
              width="38"
              height={Math.max(12, norm * 135)}
              rx="4"
              fill="#0284c7"
              fillOpacity="0.2"
              stroke="#0284c7"
              strokeWidth="1.5"
            />

            <text x="44" y="205" fontSize="10" fontFamily="IBM Plex Mono" fill="#475569">
              {diagram.controlLabel}: {value} {diagram.unit}
            </text>
            <text x="215" y="205" fontSize="10" fontFamily="IBM Plex Mono" fill="#0369a1" fontWeight="600">
              {diagram.outputLabel}: {Math.round(norm * 100)}% {diagram.outputUnit}
            </text>
          </svg>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="dynamic-param-slider">{diagram.controlLabel}</label>
              <span className="font-mono font-semibold tabular-nums">
                {value} {diagram.unit}
              </span>
            </div>
            <input
              id="dynamic-param-slider"
              type="range"
              min={diagram.min}
              max={diagram.max}
              step={diagram.step}
              value={value}
              onChange={(e) => {
                setIsPlaying(false);
                setValue(Number(e.target.value));
              }}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <span className="block text-xs font-semibold text-slate-500">
              Governing Relationship
            </span>
            <p className="mt-1 font-mono text-xs text-slate-900">
              {diagram.formulaDescription}
            </p>
          </div>

          {activeStep && (
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {diagram.steps.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(idx);
                      setValue(Number((diagram.min + s.highlightFactor * safeSpan).toFixed(2)));
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      stepIdx === idx
                        ? 'bg-sky-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Stage {idx + 1}
                  </button>
                ))}
              </div>
              <h4 className="pt-1 text-sm font-semibold text-slate-900">
                {activeStep.title}
              </h4>
              <p className="text-xs leading-relaxed text-slate-600">
                {activeStep.caption}
              </p>
            </div>
          )}
        </div>

        <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-900">Key Takeaway: </strong>
          {diagram.takeaway}
        </p>
      </div>
    </div>
  );
};
