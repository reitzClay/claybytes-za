import React, { useState } from 'react';
import { CheckCircle2, Clock, Sparkles, PhoneCall, Calendar, Languages, Zap, ArrowRight, Layers, ShieldCheck } from 'lucide-react';

export const RoadmapSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      badge: 'Live Today',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      title: '1. Voice & WhatsApp Intake',
      subtitle: 'Instant WebRTC voice & automated WhatsApp dispatches',
      description: 'Sub-second voice conversations, instant Brevo proposal emails, automated WhatsApp quote dispatches, and spreadsheet catalog search.',
      metrics: ['24/7 web voice & chat widget', 'Automated quotation emails', 'WhatsApp Business messaging'],
      icon: CheckCircle2,
      accent: 'emerald',
    },
    {
      badge: 'In Development',
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
      title: '2. Calendar Booking & Multi-Tasking',
      subtitle: 'Real-time scheduling & automated task execution',
      description: 'Clibo checks your Google or Outlook calendar in real-time, books on-site consultations, and executes multiple backend tasks in a single conversation.',
      metrics: ['Live calendar scheduling & .ics invites', 'Multi-step task execution', 'Instant PDF quote generation'],
      icon: Zap,
      accent: 'indigo',
    },
    {
      badge: 'On the Horizon',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      title: '3. Bilingual & Live Phone Transfer',
      subtitle: 'Fluent Afrikaans, English & human warm transfers',
      description: 'Seamless switching between Afrikaans and English, plus live phone call transfers straight to your cell phone when a human needs to step in.',
      metrics: ['Fluent Afrikaans & English switching', 'Live phone call warm transfers', 'Proactive morning WhatsApp briefings'],
      icon: Sparkles,
      accent: 'cyan',
    },
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto space-y-16 relative overflow-hidden">
      {/* Background ambient grid/glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(69,97,209,0.15),rgba(255,255,255,0))] pointer-events-none" />

      <div className="text-center space-y-4 relative z-10">
        <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Interactive Platform Evolution</span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          The Evolution of <span className="text-indigo-400">Clibo COO</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9baeb0]">
          Click through the evolutionary stages below to see how Clibo transforms from an instant voice receptionist into an autonomous business engine.
        </p>
      </div>

      {/* Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left column: Step Selectors */}
        <div className="lg:col-span-5 space-y-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer group relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#1e293b]/90 border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-[1.02]'
                    : 'bg-[#0b1120]/80 border-slate-800/80 hover:border-slate-700 hover:bg-[#111827]'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <span className={`text-[10px] font-mono px-3 py-1 rounded-full border ${step.badgeColor}`}>
                    {step.badge}
                  </span>
                  <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1 relative z-10">{step.title}</h3>
                <p className="text-xs text-[#9baeb0] leading-relaxed relative z-10">{step.subtitle}</p>
              </div>
            );
          })}
        </div>

        {/* Right column: Dynamic Interactive Preview Card */}
        <div className="lg:col-span-7">
          <div className="bg-gradient-to-br from-[#1e293b] via-[#0b1120] to-[#090d16] border-2 border-indigo-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-500">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-mono font-bold">
                    0{activeStep + 1}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">Stage Details</span>
                    <h4 className="text-xl font-extrabold text-white">{steps[activeStep].title}</h4>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                  Phase {activeStep + 1} of 3
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Key Capabilities:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {steps[activeStep].metrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Status: <strong className="text-white">{steps[activeStep].badge}</strong></span>
                <a href="#contact" className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors font-bold">
                  <span>Get Started With Clibo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
