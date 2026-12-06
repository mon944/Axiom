import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import {
  calculateFastenerAllocation,
  calculateMmrBonus,
  evaluateToleranceZone,
} from '../utils/studyLogic';

type LabModuleId = 'zone' | 'mmr' | 'datum6dof' | 'fastener';

const LAB_MODULES: { id: LabModuleId; label: string; section: string }[] = [
  { id: 'zone', label: '01. Cylindrical vs Square (+57%)', section: 'Section 1' },
  { id: 'mmr', label: '02. MMR Bonus & GO-Gauge', section: 'Section 3' },
  { id: 'datum6dof', label: '03. 6-DOF Datum Order (A|B vs B|A)', section: 'Section 5' },
  { id: 'fastener', label: '04. Fastener & Projected Zone (P)', section: 'Section 7' },
];

export const IsoGpsVisualLab: React.FC = () => {
  const [activeModule, setActiveModule] = useState<LabModuleId>('zone');

  return (
    <section aria-labelledby="visual-lab-heading" className="space-y-6">
      <div className="space-y-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Interactive Engineering Figures &amp; Animations · 4 Live Simulators
          </p>
          <h2
            id="visual-lab-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Visual Simulation Lab
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Drag sliders or press Play to see how tolerances, virtual GO-gauges, 6-DOF clamping, and bolt clearances behave physically.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose engineering simulation"
          className="flex flex-wrap gap-2"
        >
          {LAB_MODULES.map((mod) => {
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveModule(mod.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {mod.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeModule === 'zone' && <ZoneComparisonSim />}
      {activeModule === 'mmr' && <MmrGaugeSim />}
      {activeModule === 'datum6dof' && <Datum6DofSim />}
      {activeModule === 'fastener' && <FastenerProjectedSim />}
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 1. Square vs Cylindrical Tolerance Zone (+57% Area)                        */
/* -------------------------------------------------------------------------- */
const ZoneComparisonSim: React.FC = () => {
  const [dx, setDx] = useState(0.04);
  const [dy, setDy] = useState(0.025);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    let frameId = 0;
    let angle = Math.atan2(dy, dx);
    const tick = () => {
      angle += 0.025;
      const r = 0.047;
      setDx(Number((Math.cos(angle) * r).toFixed(3)));
      setDy(Number((Math.sin(angle) * r).toFixed(3)));
      frameId = window.requestAnimationFrame(tick);
    };
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPlaying]);

  const evalResult = useMemo(() => evaluateToleranceZone(dx, dy, 0.07, 0.1), [dx, dy]);

  // SVG coordinate mapping: 0.001 mm -> 2.1 px around center (170, 155)
  const scale = 2100;
  const cx = 170;
  const cy = 155;
  const pxX = cx + dx * scale;
  const pxY = cy - dy * scale;
  const halfSqPx = 0.035 * scale;
  const radPx = 0.05 * scale;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Interactive SVG Stage */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              0.07 × 0.07 mm Square vs. Ø0.10 mm ISO GPS Circle
            </h3>
            <p className="text-xs text-slate-500">
              Try orbiting the hole center in the shaded corner bonus pockets
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Orbit</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Animate Orbit</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setDx(0.04);
                setDy(0.025);
              }}
              aria-label="Reset hole offset"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <svg
            viewBox="0 0 340 300"
            className="h-72 w-full max-w-md rounded-lg border border-slate-100 bg-slate-50"
            role="img"
            aria-label="Comparison of bilateral square tolerance zone and circumscribed ISO GPS cylindrical tolerance zone"
          >
            {/* Grid lines */}
            <line x1="20" y1={cy} x2="320" y2={cy} stroke="#cbd5e1" strokeDasharray="4 4" />
            <line x1={cx} y1="20" x2={cx} y2="285" stroke="#cbd5e1" strokeDasharray="4 4" />

            {/* ISO GPS Cylindrical Zone */}
            <circle
              cx={cx}
              cy={cy}
              r={radPx}
              fill="#e0f2fe"
              fillOpacity="0.65"
              stroke="#0284c7"
              strokeWidth="2.5"
            />

            {/* Traditional Square Tolerance Zone */}
            <rect
              x={cx - halfSqPx}
              y={cy - halfSqPx}
              width={halfSqPx * 2}
              height={halfSqPx * 2}
              fill="#ffffff"
              fillOpacity="0.8"
              stroke="#475569"
              strokeWidth="2"
              strokeDasharray="5 3"
            />

            {/* Cleanly positioned labels inside SVG */}
            <text x={cx - halfSqPx + 6} y={cy - halfSqPx + 14} fontSize="10" fill="#475569" fontFamily="IBM Plex Mono">
              ±0.035 Square
            </text>
            <text x={cx} y="24" textAnchor="middle" fontSize="10.5" fill="#0369a1" fontWeight="600" fontFamily="IBM Plex Mono">
              ISO GPS Ø0.10 Circle (+57% Area)
            </text>

            {/* Radial deviation vector */}
            <line
              x1={cx}
              y1={cy}
              x2={pxX}
              y2={pxY}
              stroke={evalResult.circleAccepted ? '#0284c7' : '#dc2626'}
              strokeWidth="2"
            />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />

            {/* Current Hole Center Marker */}
            <circle
              cx={pxX}
              cy={pxY}
              r="8"
              fill={
                evalResult.squareAccepted
                  ? '#059669'
                  : evalResult.circleAccepted
                    ? '#0284c7'
                    : '#dc2626'
              }
              stroke="#ffffff"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Presets */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Test points:</span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(0.015);
              setDy(0.015);
            }}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Near Center (0.015, 0.015)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(0.04);
              setDy(0.025);
            }}
            className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800 hover:bg-sky-100"
          >
            ISO GPS Bonus Pocket (0.040, 0.025)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(0.046);
              setDy(0.042);
            }}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Out of Bounds (0.046, 0.042)
          </button>
        </div>
      </div>

      {/* Right: Sliders & Real-time Conformance Readout */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="dx-slider">Horizontal Shift (ΔX)</label>
              <span className="font-mono tabular-nums">{dx >= 0 ? `+${dx.toFixed(3)}` : dx.toFixed(3)} mm</span>
            </div>
            <input
              id="dx-slider"
              type="range"
              min={-0.055}
              max={0.055}
              step={0.001}
              value={dx}
              onChange={(e) => {
                setIsPlaying(false);
                setDx(Number(e.target.value));
              }}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="dy-slider">Vertical Shift (ΔY)</label>
              <span className="font-mono tabular-nums">{dy >= 0 ? `+${dy.toFixed(3)}` : dy.toFixed(3)} mm</span>
            </div>
            <input
              id="dy-slider"
              type="range"
              min={-0.055}
              max={0.055}
              step={0.001}
              value={dy}
              onChange={(e) => {
                setIsPlaying(false);
                setDy(Number(e.target.value));
              }}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          {/* Dual-coded Conformance Cards */}
          <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-1">
            <div
              className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
                evalResult.squareAccepted
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                {evalResult.squareAccepted ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-red-600" aria-hidden="true" />
                )}
                <span>Old ± Square Zone</span>
              </div>
              <span className="font-mono text-xs font-bold">
                {evalResult.squareAccepted ? 'ACCEPTED' : 'REJECTED'}
              </span>
            </div>

            <div
              className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
                evalResult.circleAccepted
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                {evalResult.circleAccepted ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-red-600" aria-hidden="true" />
                )}
                <span>ISO GPS Ø0.10 Circle</span>
              </div>
              <span className="font-mono text-xs font-bold">
                {evalResult.circleAccepted ? 'ACCEPTED' : 'REJECTED'}
              </span>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-xs">
            <div>
              <dt className="text-slate-500">Radial Offset (r)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {evalResult.radialDeviation.toFixed(3)} mm
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Max Allowed Radius</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                0.050 mm
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-900">Why it matters: </strong>
          {evalResult.verdictLabel}. Because bolts are round, any center within radius 0.050 mm fits just as safely as the square’s diagonal corner—giving machinists 57% more area without sacrificing clearance.
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. MMR Bonus Tolerance & GO-Gauge Simulator (MMVS)                         */
/* -------------------------------------------------------------------------- */
const MmrGaugeSim: React.FC = () => {
  const [kind, setKind] = useState<'external' | 'internal'>('external');
  const [actualDia, setActualDia] = useState(9.95);
  const [actualDeviation, setActualDeviation] = useState(0.12);
  const [gaugeProgress, setGaugeProgress] = useState(0.65);
  const [isPlaying, setIsPlaying] = useState(false);

  const mms = kind === 'external' ? 10.0 : 12.0;
  const lms = kind === 'external' ? 9.9 : 12.1;
  const baseTol = kind === 'external' ? 0.1 : 0.2;

  const handleKindSwitch = (nextKind: 'external' | 'internal') => {
    setKind(nextKind);
    setIsPlaying(false);
    if (nextKind === 'external') {
      setActualDia(9.95);
      setActualDeviation(0.12);
    } else {
      setActualDia(12.06);
      setActualDeviation(0.22);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    let frame = 0;
    let t = 0;
    const step = () => {
      t += 0.015;
      setGaugeProgress((Math.sin(t) + 1) / 2);
      frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [isPlaying]);

  const result = useMemo(
    () => calculateMmrBonus(kind, mms, lms, baseTol, actualDia, actualDeviation),
    [kind, mms, lms, baseTol, actualDia, actualDeviation]
  );

  // Visual geometry for SVG
  const gaugeX = 35 + gaugeProgress * 115;
  const bendOffsetPx = actualDeviation * 75;
  const partThicknessOffset = kind === 'external' ? (actualDia - 9.9) * 80 : (12.1 - actualDia) * 80;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => handleKindSwitch('external')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                kind === 'external'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              External Shaft (Ø10 + Ring Gauge)
            </button>
            <button
              type="button"
              onClick={() => handleKindSwitch('internal')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                kind === 'internal'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Internal Hole (Ø12 + Pin Gauge)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause Gauge</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Slide GO-Gauge</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4">
          <svg
            viewBox="0 0 360 220"
            className="h-64 w-full rounded-lg border border-slate-100 bg-slate-50"
            role="img"
            aria-label="Animated virtual GO-gauge passing over workpiece"
          >
            {/* Center axis reference */}
            <line x1="20" y1="110" x2="340" y2="110" stroke="#94a3b8" strokeDasharray="6 4" />

            {kind === 'external' ? (
              <>
                {/* Ring Gauge boundary (MMVS = 10.10) */}
                <g transform={`translate(${gaugeX}, 0)`}>
                  <rect
                    x="0"
                    y="42"
                    width="75"
                    height="22"
                    rx="3"
                    fill={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    fillOpacity="0.2"
                    stroke={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    strokeWidth="2"
                  />
                  <rect
                    x="0"
                    y="156"
                    width="75"
                    height="22"
                    rx="3"
                    fill={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    fillOpacity="0.2"
                    stroke={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    strokeWidth="2"
                  />
                  <text x="4" y="34" fontSize="10" fontFamily="IBM Plex Mono" fill="#0f172a" fontWeight="600">
                    Ring Gauge MMVS Ø{result.mmvs.toFixed(2)}
                  </text>
                </g>

                {/* Bent Shaft */}
                <path
                  d={`M 130 ${76 - partThicknessOffset} Q 225 ${76 - partThicknessOffset - bendOffsetPx} 320 ${76 - partThicknessOffset} L 320 ${144 + partThicknessOffset} Q 225 ${144 + partThicknessOffset - bendOffsetPx} 130 ${144 + partThicknessOffset} Z`}
                  fill="#cbd5e1"
                  stroke="#334155"
                  strokeWidth="2"
                />
                <text x="165" y="114" fontSize="11" fontFamily="IBM Plex Mono" fill="#0f172a" fontWeight="600">
                  Shaft Ø{actualDia.toFixed(2)} mm
                </text>
              </>
            ) : (
              <>
                {/* Workpiece block with offset hole */}
                <rect x="140" y="35" width="180" height="150" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
                <rect
                  x="140"
                  y={74 - partThicknessOffset - bendOffsetPx * 0.7}
                  width="180"
                  height={72 + partThicknessOffset * 2}
                  fill="#ffffff"
                  stroke="#334155"
                  strokeWidth="1.5"
                />

                {/* Sliding Pin Gauge (MMVS = 11.80) */}
                <g transform={`translate(${gaugeX}, 0)`}>
                  <rect
                    x="0"
                    y="82"
                    width="125"
                    height="56"
                    rx="3"
                    fill={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    fillOpacity="0.25"
                    stroke={result.passesGoGauge ? '#0284c7' : '#dc2626'}
                    strokeWidth="2"
                  />
                  <text x="6" y="113" fontSize="10" fontFamily="IBM Plex Mono" fill="#0f172a" fontWeight="600">
                    Pin Gauge Ø{result.mmvs.toFixed(2)}
                  </text>
                </g>
              </>
            )}
          </svg>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="mmr-dia-slider">
                Actual Manufactured Diameter ({kind === 'external' ? '9.90–10.00' : '12.00–12.10'})
              </label>
              <span className="font-mono font-semibold tabular-nums">
                Ø{actualDia.toFixed(2)} mm
              </span>
            </div>
            <input
              id="mmr-dia-slider"
              type="range"
              min={kind === 'external' ? 9.9 : 12.0}
              max={kind === 'external' ? 10.0 : 12.1}
              step={0.01}
              value={actualDia}
              onChange={(e) => setActualDia(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="mmr-dev-slider">
                Actual {kind === 'external' ? 'Axial Bend' : 'Hole Position Shift'}
              </label>
              <span className="font-mono font-semibold tabular-nums">
                Ø{actualDeviation.toFixed(2)} mm
              </span>
            </div>
            <input
              id="mmr-dev-slider"
              type="range"
              min={0}
              max={kind === 'external' ? 0.25 : 0.35}
              step={0.01}
              value={actualDeviation}
              onChange={(e) => setActualDeviation(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <dl className="grid grid-cols-3 gap-3 rounded-lg bg-slate-50 p-4 text-xs">
            <div>
              <dt className="text-slate-500">Base Tol.</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                Ø{baseTol.toFixed(2)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Bonus Tol.</dt>
              <dd className="mt-0.5 font-mono font-semibold text-sky-700 tabular-nums">
                +{result.bonusTolerance.toFixed(2)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Total Allowed</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                Ø{result.totalAllowance.toFixed(2)}
              </dd>
            </div>
          </dl>

          <div
            className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-xs font-semibold ${
              result.passesGoGauge
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {result.passesGoGauge ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            )}
            <span>{result.statusText}</span>
          </div>
        </div>

        <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
          Notice how shrinking the shaft (or enlarging the hole) away from MMS adds 1:1 bonus tolerance, so the part still slides cleanly through the fixed MMVS GO-gauge.
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. 6-DOF Datum Immobilization & Precedence (A|B vs B|A)                    */
/* -------------------------------------------------------------------------- */
const Datum6DofSim: React.FC = () => {
  const [order, setOrder] = useState<'AB' | 'BA'>('AB');
  const [step, setStep] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStep((s) => (s >= 3 ? 0 : s + 1));
    }, 1500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const freeDofs = step === 0 ? 6 : step === 1 ? 3 : step === 2 ? 1 : 0;

  const stepDescriptions = [
    'Free Floating Part: 6 DOFs unconstrained (can slide along X, Y, Z and rotate around Rx, Ry, Rz).',
    `Primary Datum ${order === 'AB' ? 'A' : 'B'} Seated: 3 DOFs locked (1 translation, 2 rotations). The imperfect part lies flat against the main granite plate.`,
    `Secondary Datum ${order === 'AB' ? 'B' : 'A'} Seated: 2 more DOFs locked. Only 1 sliding direction remains.`,
    'Tertiary Datum C Seated: Final 1 DOF locked! All 6 DOFs are immobilized in a repeatable coordinate origin.',
  ];

  // Visual tilt angle illustrates non-ideal 88.5 deg corner seating against A vs B
  const tiltDeg = step === 0 ? -5 : order === 'AB' ? 0 : -4.2;
  const shiftY = step === 0 ? -18 : 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setOrder('AB')}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                order === 'AB'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Order: [ ⌖ | Ø0.2 | A | B ]
            </button>
            <button
              type="button"
              onClick={() => setOrder('BA')}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                order === 'BA'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Reversed: [ ⌖ | Ø0.2 | B | A ]
            </button>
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
                  <span>Play 3-2-1</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStep((s) => (s + 1) % 4);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Step</span>
            </button>
          </div>
        </div>

        <div className="mt-4">
          <svg
            viewBox="0 0 360 240"
            className="h-64 w-full rounded-lg border border-slate-100 bg-slate-50"
            role="img"
            aria-label="6-DOF workpiece seating against primary and secondary datum simulators"
          >
            {/* Granite Surface Plates (Simulators) */}
            <rect x="65" y="35" width="12" height="175" fill="#334155" />
            <text x="42" y="128" fontSize="11" fontWeight="700" fill="#0f172a">
              A
            </text>
            <rect x="65" y="198" width="230" height="12" fill="#334155" />
            <text x="175" y="226" fontSize="11" fontWeight="700" fill="#0f172a">
              B
            </text>

            {/* Non-ideal workpiece (exaggerated 86° bottom face to visualize seating tilt) */}
            <g
              transform={`translate(0, ${shiftY}) rotate(${tiltDeg}, 82, 194)`}
              style={{ transition: 'transform 350ms ease-out' }}
            >
              <polygon
                points="80,65 250,65 250,185 80,196"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Target hole inside part */}
              <circle cx="165" cy="125" r="20" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <line x1="158" y1="125" x2="172" y2="125" stroke="#0284c7" strokeWidth="1.5" />
              <line x1="165" y1="118" x2="165" y2="132" stroke="#0284c7" strokeWidth="1.5" />
              <text x="142" y="96" fontSize="10" fontFamily="IBM Plex Mono" fill="#0369a1">
                Hole Axis
              </text>
            </g>

            {/* Contact points */}
            {step >= 1 && (
              <circle
                cx={order === 'AB' ? 80 : 230}
                cy={order === 'AB' ? 90 : 196}
                r="5"
                fill="#059669"
              />
            )}
            {step >= 2 && (
              <circle
                cx={order === 'AB' ? 80 : 80}
                cy={order === 'AB' ? 196 : 70}
                r="5"
                fill="#0284c7"
              />
            )}
          </svg>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Clamping Stage {step} of 3
            </span>
            <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
              {freeDofs} / 6 DOFs Free
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {['0: Free', '1: Primary', '2: Secondary', '3: Locked'].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStep(idx);
                }}
                className={`rounded-md py-2 text-xs font-medium transition-colors ${
                  step === idx
                    ? 'bg-sky-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <p className="rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            {stepDescriptions[step]}
          </p>

          <div className="rounded-lg border border-slate-200 p-4 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-900">
              {order === 'AB' ? 'A|B Seating:' : 'B|A Seating:'}{' '}
            </strong>
            {order === 'AB'
              ? 'Edge A rests flush against the vertical plate (3 DOFs locked); bottom edge B touches at only one corner stop.'
              : 'Bottom edge B sits flat on the table first (3 DOFs locked)—tilting the entire part and shifting the measured hole position!'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Floating vs Fixed Fastener & Projected Tolerance Zone (P)               */
/* -------------------------------------------------------------------------- */
const FastenerProjectedSim: React.FC = () => {
  const [assemblyType, setAssemblyType] = useState<'floating' | 'fixed'>('fixed');
  const [tiltDeg, setTiltDeg] = useState(1.2);
  const [plateThickness, setPlateThickness] = useState(16);
  const [useProjectedZone, setUseProjectedZone] = useState(true);

  const holeMin = 12.4;
  const boltMax = 12.0;

  const calc = useMemo(
    () =>
      calculateFastenerAllocation(
        assemblyType,
        holeMin,
        boltMax,
        plateThickness,
        tiltDeg
      ),
    [assemblyType, plateThickness, tiltDeg]
  );

  const boltAngleShiftPx = tiltDeg * 8;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setAssemblyType('floating')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                assemblyType === 'floating'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              Floating (Clearance + Nut)
            </button>
            <button
              type="button"
              onClick={() => setAssemblyType('fixed')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                assemblyType === 'fixed'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              Fixed (Threaded Bottom Plate)
            </button>
          </div>

          {assemblyType === 'fixed' && (
            <button
              type="button"
              onClick={() => setUseProjectedZone((v) => !v)}
              aria-pressed={useProjectedZone}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                useProjectedZone
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              Projected Zone (P): {useProjectedZone ? 'ON' : 'OFF'}
            </button>
          )}
        </div>

        <div className="mt-4">
          <svg
            viewBox="0 0 360 230"
            className="h-64 w-full rounded-lg border border-slate-100 bg-slate-50"
            role="img"
            aria-label="Fastener assembly clearance and projected tolerance zone visualization"
          >
            {/* Bottom Plate */}
            <rect x="60" y="135" width="240" height="65" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
            <text x="70" y="188" fontSize="10" fontFamily="IBM Plex Mono" fill="#334155">
              {assemblyType === 'fixed' ? 'Tapped Hole (M12)' : 'Lower Clearance Hole (Ø12.4)'}
            </text>

            {/* Top Plate */}
            <rect
              x="60"
              y={135 - plateThickness * 3.5}
              width="240"
              height={plateThickness * 3.5}
              fill="#e2e8f0"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <text x="70" y={135 - plateThickness * 3.5 + 16} fontSize="10" fontFamily="IBM Plex Mono" fill="#334155">
              Top Plate ({plateThickness} mm)
            </text>

            {/* Clearance Bore */}
            <rect
              x="156"
              y={135 - plateThickness * 3.5}
              width="48"
              height={plateThickness * 3.5 + 65}
              fill="#ffffff"
              stroke="#64748b"
              strokeDasharray="3 3"
            />

            {/* Projected Zone highlight */}
            {assemblyType === 'fixed' && useProjectedZone && (
              <rect
                x="166"
                y={135 - plateThickness * 3.5}
                width="28"
                height={plateThickness * 3.5}
                fill="#0284c7"
                fillOpacity="0.18"
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
            )}

            {/* Tilted M12 Bolt */}
            <g transform={`rotate(${tiltDeg * 3.5}, 180, 175)`}>
              <rect
                x="164"
                y={122 - plateThickness * 3.5}
                width="32"
                height={plateThickness * 3.5 + 65}
                rx="2"
                fill={
                  calc.interferesWithoutProjection && !useProjectedZone
                    ? '#fecaca'
                    : '#93c5fd'
                }
                stroke={
                  calc.interferesWithoutProjection && !useProjectedZone
                    ? '#dc2626'
                    : '#0369a1'
                }
                strokeWidth="2"
              />
              {/* Bolt head */}
              <rect
                x="154"
                y={108 - plateThickness * 3.5}
                width="52"
                height="14"
                rx="2"
                fill="#475569"
              />
            </g>

            {boltAngleShiftPx > 0 && (
              <text x="220" y="55" fontSize="10" fontFamily="IBM Plex Mono" fill="#0f172a">
                Tip Runout: {calc.projectedAngleOffset.toFixed(2)} mm
              </text>
            )}
          </svg>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="tilt-slider">Hole Angular Tilt</label>
              <span className="font-mono tabular-nums">{tiltDeg.toFixed(1)}°</span>
            </div>
            <input
              id="tilt-slider"
              type="range"
              min={0}
              max={2.0}
              step={0.1}
              value={tiltDeg}
              onChange={(e) => setTiltDeg(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="thickness-slider">Top Plate Thickness</label>
              <span className="font-mono tabular-nums">{plateThickness} mm</span>
            </div>
            <input
              id="thickness-slider"
              type="range"
              min={8}
              max={24}
              step={1}
              value={plateThickness}
              onChange={(e) => setPlateThickness(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600"
            />
          </div>

          <dl className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-xs">
            <div>
              <dt className="text-slate-500">Allowed Position (T)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                Ø{calc.permissibleTolerance.toFixed(2)} mm
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Top Tip Drift</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {calc.projectedAngleOffset.toFixed(2)} mm
              </dd>
            </div>
          </dl>

          <div
            className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-semibold ${
              calc.interferesWithoutProjection && !useProjectedZone
                ? 'border-red-200 bg-red-50 text-red-900'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900'
            }`}
          >
            {calc.interferesWithoutProjection && !useProjectedZone ? (
              <>
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>BOLT BINDS ON TOP PLATE — Add (P) {plateThickness} to catch tilt!</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  {assemblyType === 'floating'
                    ? 'PASS: Floating joint shares full H − F = 0.40 mm clearance.'
                    : `PASS: Projected Zone (P) ${plateThickness} guards full mating thickness.`}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
