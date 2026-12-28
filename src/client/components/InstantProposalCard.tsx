import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Building2, Mail, HelpCircle, Loader2 } from 'lucide-react';

export const InstantProposalCard: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !bottleneck.trim()) {
      setErrorMsg('Please enter your email and describe your operational bottleneck.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toEmail: email.trim(),
          recipientName: businessName.trim() || 'Business Leader',
          demoType: 'custom_solution_quote',
          problemDescription: bottleneck.trim(),
        }),
      });

      const data = (await res.json()) as any;
      if (data.success) {
        setIsSuccess(true);
      } else {
        setErrorMsg(data.error || 'Failed to dispatch proposal. Please verify your email.');
      }
    } catch {
      setErrorMsg('Network error. Please try again or reach out to info@claybytes.co.za.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="instant-proposal"
      className="relative max-w-3xl mx-auto rounded-3xl bg-[#0b1120]/95 border-2 border-[#4561d1]/40 hover:border-emerald-400/80 transition-all duration-300 p-6 sm:p-10 shadow-2xl shadow-[#4561d1]/10 backdrop-blur-xl"
    >
      {/* Background glow highlights */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#4561d1]/15 rounded-full blur-3xl pointer-events-none" />

      {isSuccess ? (
        <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-white">Proposal Dispatched to Your Inbox!</h3>
            <p className="text-sm text-[#9baeb0]">
              We just sent a tailored operational solution plan to <strong className="text-emerald-400">{email}</strong>.
            </p>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Check your inbox (or spam) for an email from <strong>Clayton Reitz | ClayBytes (info@claybytes.co.za)</strong>. You can reply directly to discuss your setup.
          </p>
          <button
            onClick={() => {
              setIsSuccess(false);
              setBottleneck('');
            }}
            className="mt-4 px-4 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            ← Submit another workflow question
          </button>
        </div>
      ) : (
        <div className="space-y-6 relative z-10">
          {/* Header */}
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-bold tracking-wide">
              <span>PREFER EMAIL ?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Get an Instant AI Solution Plan
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Describe what’s slowing your team down. Clibo will synthesize an automated workflow and email it straight to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Business Name */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300">
                  <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Company / Your Name (Optional)</span>
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Company Name / Your name (Optional)"
                  className="w-full rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/50 focus:outline-none px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Your Email Address <span className="text-rose-400">*</span></span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. clay@packhouse.co.za"
                  className="w-full rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/50 focus:outline-none px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors"
                />
              </div>
            </div>

            {/* Bottleneck Description */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300">
                <HelpCircle className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span>What is your main operational bottleneck or pain point? <span className="text-rose-400">*</span></span>
              </label>
              <textarea
                required
                rows={3}
                value={bottleneck}
                onChange={(e) => setBottleneck(e.target.value)}
                placeholder="e.g. We lose 15 hours a week hand-typing spray records for Global G.A.P. audits, or mechanics miss customer calls while under pressure"
                className="w-full rounded-xl bg-slate-900/90 border border-slate-700/80 focus:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/50 focus:outline-none px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors resize-none"
              />
            </div>

            {errorMsg ? (
              <p className="text-xs text-rose-400 font-mono">{errorMsg}</p>
            ) : null}

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-sm tracking-wide transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing &amp; Emailing Solution...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>Shoot My Tailored Solution Plan →</span>
                </>
              )}
            </button>
            <p className="text-[12px] text-center text-slate-500 font-mono">
              No spam. Sent directly from info@claybytes.co.za verified domain.
            </p>
          </form>
        </div>
      )}
    </div>
  );
};
