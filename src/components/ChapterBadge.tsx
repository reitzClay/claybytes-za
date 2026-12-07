import { MapPin, Sparkles } from 'lucide-react';
import type { TimelineMilestone } from '../data/timeline';

interface ChapterBadgeProps {
  milestone: TimelineMilestone;
  milestones: TimelineMilestone[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onJumpMilestone: (id: string) => void;
  onOpenDetails: () => void;
}

export function ChapterBadge({
  milestone,
  milestones,
  onJumpMilestone,
  onOpenDetails,
}: ChapterBadgeProps) {
  return (
    <div className="pointer-events-auto fixed left-3 bottom-3 z-30 max-w-[min(380px,calc(100vw-24px))] sm:left-4 sm:bottom-4">
      <div className="rounded-2xl border border-slate-700/60 bg-slate-950/88 p-4 font-sans shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between text-[10.5px] font-mono tracking-wider uppercase text-cyan-400">
          <span className="flex items-center gap-1 font-semibold">
            <Sparkles className="h-3 w-3" />
            {milestone.era} // {milestone.shortLabel}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <MapPin className="h-3 w-3 text-cyan-400" />
            {milestone.badge}
          </span>
        </div>

        <h2 className="mt-1.5 text-base font-bold text-slate-100 sm:text-lg">
          {milestone.title}
        </h2>
        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
          {milestone.subtitle}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenDetails}
            className="cursor-pointer rounded-lg border border-cyan-400/50 bg-cyan-500/20 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/35 hover:border-cyan-300"
          >
            Inspect Milestone
          </button>

          <select
            value={milestone.id}
            onChange={(e) => onJumpMilestone(e.target.value)}
            className="cursor-pointer rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-200 outline-none hover:border-cyan-400"
          >
            {milestones.map((m) => (
              <option key={m.id} value={m.id}>
                {m.shortLabel}: {m.title}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
