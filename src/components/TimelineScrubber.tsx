import { TIMELINE_MILESTONES, type TimelineMilestone } from '../data/timeline';

interface TimelineScrubberProps {
  activeMilestone: TimelineMilestone;
  atHorizon: boolean;
  progress: number;
  onSelectMilestone: (id: string) => void;
  onScrub: (progress01: number) => void;
}

export function TimelineScrubber({
  activeMilestone,
  atHorizon,
  progress,
  onSelectMilestone,
  onScrub,
}: TimelineScrubberProps) {
  return (
    <nav
      aria-label="Chronological Career Timeline"
      className="pointer-events-auto fixed top-[104px] left-1/2 z-20 flex w-[min(94vw,680px)] -translate-x-1/2 flex-col gap-1.5 rounded-2xl border border-slate-400/20 bg-slate-950/78 px-3 py-2 backdrop-blur-md shadow-xl sm:top-4 sm:w-auto sm:max-w-[540px] lg:top-[76px]"
    >
      <div className="flex items-center justify-between gap-1 overflow-x-auto pb-0.5">
        {TIMELINE_MILESTONES.map((m) => {
          const isActive = !atHorizon && activeMilestone.id === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectMilestone(m.id)}
              style={
                isActive
                  ? { borderColor: m.accentHex, color: m.accentHex }
                  : undefined
              }
              className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold transition ${
                isActive
                  ? 'bg-slate-900/95 shadow-sm'
                  : 'border-transparent text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              {m.shortLabel}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onSelectMilestone('horizon-2027')}
          className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold transition ${
            atHorizon
              ? 'border-cyan-400 bg-cyan-950/70 text-cyan-300'
              : 'border-transparent text-cyan-500/80 hover:border-cyan-500/40 hover:text-cyan-300'
          }`}
        >
          2027+
        </button>
      </div>

      {/* Smooth Continuous Scrub Bar */}
      <div className="flex items-center gap-2 px-1">
        <span className="font-mono text-[9.5px] text-slate-500">2012</span>
        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={(e) => onScrub(Number(e.target.value) / 1000)}
          aria-label="Scrub timeline runway"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-cyan-400"
        />
        <span className="font-mono text-[9.5px] text-emerald-400">DEC 26</span>
      </div>
    </nav>
  );
}
