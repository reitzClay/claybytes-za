import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Compass, Layers, MessageCircle } from 'lucide-react';
import { FOUNDER_PROFILE, type TimelineMilestone } from '../data/timeline';
import type { TelemetrySnapshot } from '../world/RunwayScene';

interface ZoneHudCardProps {
  milestone: TimelineMilestone;
  atHorizon: boolean;
  telemetry: TelemetrySnapshot;
  onInspect: (milestone: TimelineMilestone) => void;
  onJumpToBootcamp: () => void;
}

export function ZoneHudCard({
  milestone,
  atHorizon,
  telemetry,
  onInspect,
  onJumpToBootcamp,
}: ZoneHudCardProps) {
  const [collapsed, setCollapsed] = useState(false);
  const borderColor = atHorizon ? '#22d3ee' : milestone.accentHex;
  const badgeText = atHorizon
    ? 'HORIZON GATE // 2027 JAN...'
    : milestone.badge;
  const title = atHorizon
    ? 'Next Chapter Loading: 2027 Jan'
    : milestone.title;
  const desc = atHorizon
    ? 'Data-driven sky-runway: every new build pushed to timeline.ts automatically extends the highway forward.'
    : milestone.summary;

  return (
    <aside
      style={{ borderColor }}
      className="pointer-events-auto fixed bottom-3 left-3 z-20 w-[min(365px,calc(100vw-88px))] rounded-2xl border bg-slate-950/82 p-3.5 backdrop-blur-md shadow-2xl transition-colors duration-300 sm:bottom-4 sm:left-4 sm:w-[385px] sm:p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div
          style={{ color: borderColor }}
          className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
        >
          <Compass className="h-3 w-3 shrink-0" />
          <span className="truncate">{badgeText}</span>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand zone card' : 'Collapse zone card'}
          className="cursor-pointer rounded p-1 text-slate-400 transition hover:text-white"
        >
          {collapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      <h2 className="mt-1 text-base font-bold text-slate-100 sm:text-lg">
        {title}
      </h2>

      {!collapsed && (
        <>
          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            {desc}
          </p>

          {/* Stack preview pills */}
          {!atHorizon && (
            <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
              {milestone.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </>
      )}

      {/* Telemetry + Actions */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 pt-2.5">
        <div className="font-mono text-[10.5px] text-slate-400">
          Z:{telemetry.z.toFixed(0)} &bull; ALT:{telemetry.altitude.toFixed(1)}m &bull;{' '}
          {telemetry.speed.toFixed(0)}u/s
        </div>

        <div className="flex items-center gap-2">
          {milestone.id === '2026-dec-bootcamp' ? (
            <a
              href={FOUNDER_PROFILE.bootcampWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1.5 font-mono text-[11px] font-bold text-emerald-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Apply</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onJumpToBootcamp}
              className="hidden cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-2 py-1.5 font-mono text-[10.5px] font-semibold text-emerald-300 transition hover:bg-emerald-900/70 sm:inline-flex"
            >
              <span>Bootcamp</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onInspect(milestone)}
            style={{ backgroundColor: borderColor }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-bold text-slate-950 transition hover:brightness-110"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{atHorizon ? 'Bootcamp' : milestone.ctaLabel}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
