import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { FOUNDER_PROFILE, type TimelineMilestone } from '../data/timeline';

interface DetailDrawerProps {
  milestone: TimelineMilestone | null;
  onClose: () => void;
  onBackToClassic?: () => void;
}

export function DetailDrawer({ milestone, onClose, onBackToClassic }: DetailDrawerProps) {
  if (!milestone) return null;

  const isClibo = milestone.id === '2026-clibo';

  return (
    <div
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-40 flex justify-end bg-slate-950/65 backdrop-blur-sm"
    >
      <div
        className="flex-1"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="custom-scroll relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-700/60 bg-slate-950/95 p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span
              style={{ color: milestone.accentHex }}
              className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase"
            >
              {milestone.badge}
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-100 sm:text-2xl">
              {milestone.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{milestone.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            {onBackToClassic && (
              <button
                type="button"
                onClick={onBackToClassic}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <span>← Back to CV</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details drawer"
              className="cursor-pointer rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">
          {milestone.summary}
        </p>

        {/* Highlights */}
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
            Key Milestones &amp; Impact
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
            {milestone.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span
                  style={{ backgroundColor: milestone.accentHex }}
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bootcamp Week 1-4 Syllabus */}
        {milestone.bootcampWeeks && (
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-bold tracking-wider text-emerald-300 uppercase">
                1-Month Bootcamp Syllabus (Dec 2026)
              </h3>
              <span className="rounded-full border border-emerald-500/40 bg-emerald-950/70 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                ~R500 / ~€25
              </span>
            </div>

            {milestone.bootcampWeeks.map((wk) => (
              <div
                key={wk.week}
                className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4"
              >
                <div className="font-mono text-xs font-bold text-emerald-400">
                  {wk.week} — {wk.title}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {wk.outcomes.map((o) => (
                    <li key={o}>• {o}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Clibo App Tester CTA */}
        {isClibo && (
          <div className="mt-5 rounded-xl border border-purple-500/30 bg-purple-950/20 p-4">
            <h3 className="font-mono text-xs font-bold tracking-wider text-purple-300 uppercase">
              Clibo AI Companion (Android APK Tester)
            </h3>
            <p className="mt-2 text-xs text-slate-300">
              Floating system overlay assistant (<code className="text-purple-200">nl.claybytes.clibo</code>) with multimodal screen analysis, encrypted local memory, and Java 21 / Spring Boot 4 / Flutter architecture.
            </p>
            <div className="mt-3">
              <a
                href={FOUNDER_PROFILE.cliboPlayStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-500/50 bg-purple-950/50 px-4 py-2.5 font-mono text-xs font-semibold text-purple-200 transition hover:bg-purple-900/60"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Clibo Android Tester Link</span>
              </a>
            </div>
          </div>
        )}

        {/* Legal Footer */}
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-[11px] text-slate-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            {FOUNDER_PROFILE.legalName} • CIPC {FOUNDER_PROFILE.cipcReg} • {FOUNDER_PROFILE.bbbee}
          </span>
        </div>
      </aside>
    </div>
  );
}
