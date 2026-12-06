import { ExternalLink, Mail, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { FOUNDER_PROFILE, type TimelineMilestone } from '../data/timeline';

interface DetailDrawerProps {
  milestone: TimelineMilestone | null;
  onClose: () => void;
}

export function DetailDrawer({ milestone, onClose }: DetailDrawerProps) {
  if (!milestone) return null;

  const isBootcamp = milestone.id === '2026-dec-bootcamp';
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
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details drawer"
            className="cursor-pointer rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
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

        {/* Enterprise Case Studies */}
        {milestone.caseStudies && (
          <div className="mt-5 space-y-3">
            <h3 className="font-mono text-xs font-bold tracking-wider text-sky-300 uppercase">
              Verified Production Case Studies
            </h3>
            {milestone.caseStudies.map((cs) => (
              <div
                key={cs.org}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-100">{cs.org}</h4>
                  <span className="font-mono text-[11px] text-slate-400">{cs.period}</span>
                </div>
                <div className="mt-0.5 text-xs font-medium text-cyan-300">
                  {cs.role} • {cs.location}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {cs.impact}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {cs.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold tracking-wider text-slate-400 uppercase">
            Era Technology Stack
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {milestone.techStack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-800 pt-5">
          <a
            href={
              isBootcamp
                ? FOUNDER_PROFILE.bootcampWhatsappUrl
                : FOUNDER_PROFILE.whatsappUrl
            }
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 font-mono text-xs font-bold text-emerald-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {isBootcamp ? 'Apply on WhatsApp (+27 79 141 5159)' : 'WhatsApp Clayton'}
            </span>
          </a>

          <a
            href={`mailto:${FOUNDER_PROFILE.primaryEmail}?subject=${encodeURIComponent(
              isBootcamp
                ? 'ClayBytes 1-Month Bootcamp Application (Dec 2026)'
                : `ClayBytes Inquiry — ${milestone.title}`
            )}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-cyan-400"
          >
            <Mail className="h-4 w-4 text-cyan-400" />
            <span>{FOUNDER_PROFILE.primaryEmail}</span>
          </a>

          {isClibo && (
            <a
              href={FOUNDER_PROFILE.cliboPlayStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-500/50 bg-purple-950/50 px-4 py-2.5 font-mono text-xs font-semibold text-purple-200 transition hover:bg-purple-900/60"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Clibo Android Tester Link</span>
            </a>
          )}
        </div>

        {/* Legal Footer */}
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-[11px] text-slate-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            {FOUNDER_PROFILE.legalName} • CIPC {FOUNDER_PROFILE.cipcReg} • KVK {FOUNDER_PROFILE.kvkReg} •{' '}
            {FOUNDER_PROFILE.bbbee}
          </span>
        </div>
      </aside>
    </div>
  );
}
