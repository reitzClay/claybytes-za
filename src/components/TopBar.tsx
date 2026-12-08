import { FileText, Mail, MessageCircle, Rocket } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/timeline';

interface TopBarProps {
  classicOpen: boolean;
  hudHidden: boolean;
  onToggleHud: () => void;
  onJumpToBootcamp: () => void;
  onToggleClassic: (open: boolean) => void;
}

export function TopBar({
  classicOpen,
  hudHidden,
  onToggleHud,
  onJumpToBootcamp,
  onToggleClassic,
}: TopBarProps) {
  return (
    <header className="pointer-events-none fixed top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-end gap-2 sm:top-4 sm:left-4 sm:right-4">
      {/* Primary Action Controls */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-2">
        {!hudHidden && (
          <>
            <button
              type="button"
              onClick={onJumpToBootcamp}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/55 bg-emerald-950/75 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-300 shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-900/80"
            >
              <Rocket className="h-3.5 w-3.5" />
              <span>Jump to Bootcamp</span>
            </button>

            <a
              href={FOUNDER_PROFILE.bootcampWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-400/25 bg-slate-950/80 px-3 py-2 font-mono text-xs text-slate-200 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300 shadow-md"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${FOUNDER_PROFILE.primaryEmail}`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-400/25 bg-slate-950/80 px-3 py-2 font-mono text-xs text-slate-200 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300 shadow-md"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleClassic(!classicOpen)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-xs backdrop-blur-md transition hover:-translate-y-0.5 shadow-md ${
                classicOpen
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                  : 'border-slate-400/25 bg-slate-950/80 text-slate-200 hover:border-cyan-400/70'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{classicOpen ? '3D Runway' : 'Classic View'}</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onToggleHud}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 font-mono text-xs font-semibold text-slate-300 shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-200"
        >
          <span>{hudHidden ? '👁 Show HUD' : '👁 Hide HUD'}</span>
        </button>
      </div>
    </header>
  );
}
