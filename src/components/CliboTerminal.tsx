import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import type { TimelineMilestone } from '../data/timeline';
import { executeCliboCommand } from '../services/cliboService';

interface TerminalLine {
  id: number;
  text: string;
  tone: 'cmd' | 'ok' | 'ai' | 'warn';
}

interface CliboTerminalProps {
  activeMilestone: TimelineMilestone;
  atHorizon: boolean;
  externalLog?: string | null;
  onJumpToId: (id: string) => void;
  onOpenDrawer: (id: string) => void;
  onOpenClassic: () => void;
}

const QUICK_CHIPS = ['bootcamp', '2026', 'corporate', 'uni', 'clibo', 'stack', 'help', '2027'];

export function CliboTerminal({
  activeMilestone,
  atHorizon,
  externalLog,
  onJumpToId,
  onOpenDrawer,
  onOpenClassic,
}: CliboTerminalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, text: '[CLIBO]: Sky-Runway co-pilot online.', tone: 'ok' },
    {
      id: 2,
      text: 'Scroll, swipe, or press W/↑ to fly forward. Click a chip or type "help".',
      tone: 'ai',
    },
  ]);

  const idCounter = useRef(3);
  const logRef = useRef<HTMLDivElement>(null);

  const appendLine = (text: string, tone: TerminalLine['tone']) => {
    setLines((prev) => [...prev.slice(-36), { id: idCounter.current++, text, tone }]);
  };

  useEffect(() => {
    if (externalLog) {
      appendLine(externalLog, 'ok');
    }
  }, [externalLog]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines, isOpen]);

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    appendLine(`$ ${trimmed}`, 'cmd');

    const result = await executeCliboCommand(trimmed, activeMilestone);
    if (result.clear) {
      setLines([]);
      return;
    }
    result.lines.forEach((l) => appendLine(l.text, l.tone));
    if (result.jumpToId) onJumpToId(result.jumpToId);
    if (result.openDrawerId) onOpenDrawer(result.openDrawerId);
    if (result.openClassic) onOpenClassic();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input;
    setInput('');
    void runCommand(val);
  };

  const promptPath = atHorizon
    ? 'clibo@claybytes:~/2027-horizon-gate$'
    : `clibo@claybytes:~/${activeMilestone.terminalPath}$`;

  const toneClass = (tone: TerminalLine['tone']) => {
    switch (tone) {
      case 'cmd':
        return 'text-cyan-300';
      case 'ok':
        return 'text-emerald-300';
      case 'ai':
        return 'text-purple-200';
      case 'warn':
        return 'text-amber-300';
    }
  };

  return (
    <div className="pointer-events-auto fixed right-3 bottom-3 z-30 sm:right-4 sm:bottom-4">
      {/* Floating Clibo Bot Chat Head Orb */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Clibo AI Co-Pilot"
          className="relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border border-purple-400/70 bg-gradient-to-br from-purple-600 to-indigo-950 text-white shadow-[0_0_32px_rgba(168,85,247,0.65)] transition hover:scale-105"
        >
          <img
            src="/assets/claybytes_minimal.png"
            alt="ClayBytes Clibo"
            className="h-14 w-14 object-contain brightness-0 invert"
          />
          <span className="absolute top-1 right-1 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
        </button>
      )}

      {/* Terminal Popover Panel when open */}
      {isOpen && (
        <section
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="w-[min(390px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-purple-500/45 bg-slate-950/95 font-mono shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_32px_rgba(168,85,247,0.2)] backdrop-blur-lg"
        >
          <div className="flex items-center justify-between border-b border-slate-800 bg-white/[0.03] px-3 py-2 text-[10.5px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="mx-2 truncate text-slate-300">{promptPath}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-purple-400">CLIBO</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize Clibo terminal"
                className="rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            ref={logRef}
            className="custom-scroll h-32 overflow-y-auto px-3 py-2.5 text-[11.5px] leading-relaxed"
          >
            {lines.map((line) => (
              <div key={line.id} className={`mb-1 break-words ${toneClass(line.tone)}`}>
                {line.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-slate-800/80 px-3 py-2">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => void runCommand(chip)}
                className="cursor-pointer rounded-md border border-purple-500/35 bg-purple-500/15 px-2 py-0.5 text-[10px] text-purple-200 transition hover:bg-purple-500/30"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-black/40 px-3 py-2"
          >
            <span className="text-xs font-bold text-cyan-400">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command (e.g. bootcamp, stack)..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder-slate-500 outline-none"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="cursor-pointer rounded p-1 text-purple-300 transition hover:bg-purple-500/20"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
