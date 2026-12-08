/*
import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { CORPORATE_FLOORS, type BuildingFloor } from '../data/timeline';

interface BuildingExplorerProps {
  activeFloor: BuildingFloor | null;
  hudVisible: boolean;
  onSelectFloor: (floorId: string) => void;
  onStepFloor: (delta: number) => void;
  onExit: () => void;
}

export function BuildingExplorer({
  activeFloor,
  hudVisible,
  onSelectFloor,
  onStepFloor,
  onExit,
}: BuildingExplorerProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!activeFloor || !hudVisible) return null;

  const idx = CORPORATE_FLOORS.findIndex((f) => f.id === activeFloor.id);
  const canGoUp = idx < CORPORATE_FLOORS.length - 1;
  const canGoDown = idx > 0;

  return (
    <section
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      aria-label="European Enterprise Building Explorer"
      className="pointer-events-auto fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-2xl flex-col gap-2 md:inset-x-auto md:right-4 md:bottom-4 md:w-[440px]"
    >
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-sky-400/35 bg-slate-950/90 px-3 py-2 backdrop-blur-lg shadow-xl">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Building2 className="h-4 w-4 shrink-0 text-sky-400" />
          {CORPORATE_FLOORS.map((f) => {
            const selected = f.id === activeFloor.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectFloor(f.id)}
                style={
                  selected
                    ? { borderColor: f.accentHex, color: f.accentHex, backgroundColor: `${f.accentHex}1f` }
                    : undefined
                }
                className={`shrink-0 cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10.5px] font-bold transition ${
                  selected
                    ? 'shadow-sm'
                    : 'border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {f.shortName}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            disabled={!canGoDown}
            onClick={() => onStepFloor(-1)}
            aria-label="Go down one company floor"
            className="cursor-pointer rounded-lg border border-slate-700 p-1.5 text-slate-300 transition hover:border-sky-400 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!canGoUp}
            onClick={() => onStepFloor(1)}
            aria-label="Go up one company floor"
            className="cursor-pointer rounded-lg border border-slate-700 p-1.5 text-slate-300 transition hover:border-sky-400 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/45 bg-rose-950/60 px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-rose-200 transition hover:bg-rose-900/70"
          >
            <LogOut className="h-3 w-3" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      <div
        style={{ borderColor: `${activeFloor.accentHex}88` }}
        className="custom-scroll max-h-[54vh] overflow-y-auto rounded-2xl border bg-slate-950/92 p-4 backdrop-blur-xl shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {activeFloor.logoUrl && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/80 bg-white/95 p-1.5">
                <img
                  src={activeFloor.logoUrl}
                  alt={activeFloor.org}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
            <div>
              <div
                style={{ color: activeFloor.accentHex }}
                className="font-mono text-[10.5px] font-bold tracking-widest uppercase"
              >
                FLOOR {String(activeFloor.floorNumber).padStart(2, '0')} &bull; {activeFloor.period}
              </div>
              <h3 className="text-base font-bold text-slate-100">{activeFloor.org}</h3>
              <p className="text-xs text-slate-400">
                {activeFloor.role} &bull; {activeFloor.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand floor details' : 'Collapse floor details'}
            className="cursor-pointer rounded-lg border border-slate-700/80 p-1.5 text-slate-400 hover:border-sky-400 hover:text-white"
          >
            {collapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {!collapsed && (
          <div className="mt-3 space-y-3">
            <div className="text-xs font-semibold text-sky-300">
              {activeFloor.headline}
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/65 p-3">
              <div className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                What I Engineered &amp; Shipped
              </div>
              <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-slate-200">
                {activeFloor.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span
                      style={{ backgroundColor: activeFloor.accentHex }}
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>Gratitude &amp; New Skills Taught</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/90 italic">
                “{activeFloor.thanksNote}”
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeFloor.skillsLearned.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-950/70 px-2 py-0.5 font-mono text-[10px] text-emerald-200"
                  >
                    <Sparkles className="h-2.5 w-2.5 text-emerald-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeFloor.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
*/
