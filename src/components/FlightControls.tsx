import { ArrowDown, ArrowUp } from 'lucide-react';

interface FlightControlsProps {
  onAscend: () => void;
  onDescend: () => void;
}

export function FlightControls({ onAscend, onDescend }: FlightControlsProps) {
  return (
    <div className="pointer-events-auto fixed right-3 bottom-[160px] z-30 flex flex-col gap-1.5 sm:right-4 sm:bottom-[180px]">
      <div className="flex flex-col overflow-hidden rounded-xl border border-cyan-400/35 bg-slate-950/85 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={onAscend}
          aria-label="Ascend altitude"
          className="flex cursor-pointer items-center justify-center gap-1.5 px-3 py-2 font-mono text-xs text-cyan-300 transition hover:bg-cyan-500/20 active:bg-cyan-500/30"
          title="Ascend (Space / Up)"
        >
          <ArrowUp className="h-4 w-4" />
          <span className="hidden sm:inline font-semibold">Ascend</span>
        </button>
        <div className="h-[1px] bg-slate-800/80" />
        <button
          type="button"
          onClick={onDescend}
          aria-label="Descend altitude"
          className="flex cursor-pointer items-center justify-center gap-1.5 px-3 py-2 font-mono text-xs text-cyan-300 transition hover:bg-cyan-500/20 active:bg-cyan-500/30"
          title="Descend (C / Q / Down)"
        >
          <ArrowDown className="h-4 w-4" />
          <span className="hidden sm:inline font-semibold">Descend</span>
        </button>
      </div>
    </div>
  );
}
