import { useEffect, useRef } from 'react';
import { ExternalLink, Mail, MessageCircle, Plane, X } from 'lucide-react';
import {
  FOUNDER_PROFILE,
  TIMELINE_MILESTONES,
  type TimelineMilestone,
} from '../data/timeline';

interface ClassicViewModalProps {
  open: boolean;
  webglUnavailable?: boolean;
  initialMilestoneId?: string | null;
  onClose: () => void;
  onInspectMilestone: (milestone: TimelineMilestone) => void;
  onFlyToMilestone: (id: string) => void;
}

export function ClassicViewModal({
  open,
  webglUnavailable,
  initialMilestoneId,
  onClose,
  onInspectMilestone,
  onFlyToMilestone,
}: ClassicViewModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && initialMilestoneId) {
      const el = document.getElementById(`cv-card-${initialMilestoneId}`);
      el?.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  }, [open, initialMilestoneId]);

  const bootcamp = TIMELINE_MILESTONES.find((m) => m.id === '2026-dec-bootcamp')!;

  return (
    <div
      ref={containerRef}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className={`custom-scroll fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 px-4 py-7 backdrop-blur-xl sm:px-8 ${
        open ? 'block' : 'hidden'
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="border-b border-slate-800 pb-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
              <img
                src="/assets/Clay.jpg"
                alt="Clayton Reitz"
                className="h-56 w-56 sm:h-64 sm:w-64 rounded-full border-4 border-cyan-400/80 object-cover shadow-[0_0_40px_rgba(34,211,238,0.3)] shrink-0"
              />
              <div className="space-y-3 pt-2">
                <div className="font-mono text-xs sm:text-sm tracking-[0.2em] text-cyan-400 uppercase">
                  Classic Scannable Timeline &amp; Recruiter CV
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold text-slate-100 leading-tight">
                  {FOUNDER_PROFILE.founder} — {FOUNDER_PROFILE.role}
                </h1>
                <p className="text-sm sm:text-base text-slate-400 font-medium">
                  {FOUNDER_PROFILE.experienceYears} &bull; {FOUNDER_PROFILE.location}
                </p>
              </div>
            </div>

            {!webglUnavailable && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-500/15 px-4.5 py-2.5 font-mono text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <X className="h-4 w-4" />
                <span>Return to 3D Runway</span>
              </button>
            )}
          </div>
        </div>

        {/* Bootcamp Hero Banner */}
        <section className="mt-6 rounded-2xl border border-emerald-500/45 bg-gradient-to-br from-emerald-950/55 via-slate-900/90 to-slate-950 p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs font-bold text-emerald-300">
                ★ PRIMARY FOCUS // DEC 2026 CLAYBYTES 1-MONTH BOOTCAMP (~R500 / ~€25)
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                Learn AI-Integrated IDE Engineering Backed by 15+ Years Senior Discipline
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-300">
                Solving the industry crisis where junior developers are disappearing while empowering
                business owners to own their web &amp; mobile presence.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={FOUNDER_PROFILE.bootcampWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4.5 py-3 font-mono text-sm font-bold text-emerald-950 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Apply</span>
              </a>
              <a
                href={`mailto:${FOUNDER_PROFILE.primaryEmail}`}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-950/50 px-4.5 py-3 font-mono text-sm font-semibold text-cyan-200 transition hover:bg-cyan-900/60"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>Email Me</span>
              </a>
              <button
                type="button"
                onClick={() => onInspectMilestone(bootcamp)}
                className="cursor-pointer rounded-xl border border-emerald-400/50 bg-slate-900/80 px-4.5 py-3 font-mono text-sm font-semibold text-emerald-300 transition hover:bg-emerald-950"
              >
                Full Syllabus
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {bootcamp.bootcampWeeks?.map((w) => (
              <div
                key={w.week}
                className="rounded-xl border border-emerald-500/25 bg-slate-950/70 p-4"
              >
                <div className="font-mono text-sm font-bold text-emerald-400">
                  {w.week}: {w.title}
                </div>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
                  {w.outcomes.map((o) => (
                    <li key={o}>• {o}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Chronological Timeline Grid */}
        <h2 className="mt-9 font-mono text-sm font-bold tracking-[0.16em] text-slate-400 uppercase">
          Chronological Career Runway (2012 → 2026 Dec)
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {TIMELINE_MILESTONES.map((m) => (
            <article
              key={m.id}
              id={`cv-card-${m.id}`}
              style={{ borderColor: `${m.accentHex}55` }}
              className="flex flex-col justify-between rounded-2xl border bg-slate-900/75 p-5.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: m.accentHex }}
                    className="font-mono text-xs font-bold uppercase"
                  >
                    {m.era}
                  </span>
                  {!webglUnavailable && (
                    <button
                      type="button"
                      onClick={() => {
                        onFlyToMilestone(m.id);
                        onClose();
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-700 px-3 py-1 font-mono text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
                    >
                      <Plane className="h-3.5 w-3.5" />
                      <span>Fly Here</span>
                    </button>
                  )}
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-slate-100">{m.title}</h3>
                <div className="text-sm font-medium text-slate-400">{m.subtitle}</div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{m.summary}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {m.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded bg-slate-950 px-2 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onInspectMilestone(m)}
                  style={{ color: m.accentHex }}
                  className="cursor-pointer font-mono text-sm font-semibold hover:underline"
                >
                  Details →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Contact & Corporate Disclosures */}
        <footer className="mt-9 grid gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-sm font-bold tracking-wider text-cyan-300 uppercase">
              Direct Contact &amp; Clibo AI
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <strong>WhatsApp / Phone:</strong>{' '}
                <a
                  href={FOUNDER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  {FOUNDER_PROFILE.whatsappNumber}
                </a>
              </li>
              <li>
                <strong>Email:</strong>{' '}
                <a
                  href={`mailto:${FOUNDER_PROFILE.primaryEmail}`}
                  className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {FOUNDER_PROFILE.primaryEmail}
                </a>
              </li>
              <li>
                <strong>Clibo Android Beta:</strong>{' '}
                <a
                  href={FOUNDER_PROFILE.cliboPlayStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-purple-300 hover:underline"
                >
                  Firebase App Distribution <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-sm font-bold tracking-wider text-slate-400 uppercase">
              Corporate &amp; Legal Registration
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <strong>Entity:</strong> {FOUNDER_PROFILE.legalName}
              </li>
              <li>
                <strong>CIPC:</strong> {FOUNDER_PROFILE.cipcReg}
              </li>
              <li>
                <strong>B-BBEE:</strong> {FOUNDER_PROFILE.bbbee}
              </li>
              <li className="pt-2 text-slate-400">
                <a href="/privacy.html" className="hover:text-cyan-300">
                  Privacy Policy
                </a>{' '}
                &bull;{' '}
                <a href="/terms.html" className="hover:text-cyan-300">
                  Terms of Service
                </a>{' '}
                &bull;{' '}
                <a href="/clibo-privacy.html" className="hover:text-cyan-300">
                  Clibo Privacy
                </a>
              </li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}
