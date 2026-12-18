import React, { useState } from 'react';
import { Mic, Send, Sparkles, PhoneCall, MessageSquare, CheckCircle2, Bot } from 'lucide-react';

export const Hero: React.FC = () => {
  const [problemInput, setProblemInput] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemInput || !whatsappNumber) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section className="relative pt-20 pb-32 px-6 overflow-hidden">
      {/* Glow background effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#3c666b]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-30 py-1.5 rounded-full bg-[#3c666b]/20 border border-[#3c666b]/40 text-xs font-mono text-white">
         { /* <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> */}
          <span>Clibo AI • Voice, WhatsApp, E-mail, Phone-calls &amp; Document Operations for SA Businesses</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Never Lose Another Job, Load, or Patient to a <span className="bg-gradient-to-r from-emerald-400 to-[#4561d1] bg-clip-text text-transparent">Missed Call</span>.
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#9baeb0]">
          Clibo answers your deskless business calls 24/7, reads your existing spreadsheets and job cards, and sends quotes, bookings, and instant WhatsApp follow-ups straight to your customers.
        </p>

        {/* Interactive Clibo Proof-of-Concept Widget */}
        <div className="max-w-xl mx-auto mt-12 bg-[#0b1120]/90 border border-[#3c666b]/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl text-left relative">
          <div className="absolute -top-3 left-8 px-3 py-1 bg-[#3c666b] text-white text-[11px] font-mono rounded-full uppercase tracking-wider shadow">
            Live Clibo Proof-of-Concept Widget
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5 mt-2">
              <div className="flex items-center gap-3 border-b border-[#3c666b]/30 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#4561d1]/20 flex items-center justify-center border border-[#4561d1]/40">
                  <Bot className="w-5 h-5 text-[#4561d1]" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Test Clibo Right Now</h3>
                  <p className="text-xs text-[#9baeb0]">Describe your business problem below and see how Clibo responds.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-2">1. What business problem do you want Clibo to solve?</label>
                <textarea
                  rows={3}
                  value={problemInput}
                  onChange={(e) => setProblemInput(e.target.value)}
                  placeholder="e.g. My mechanics are under a vehicle and miss incoming service calls, or our packhouse needs 24/7 pallet intake logging..."
                  className="w-full bg-[#0f172a] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#4561d1] transition-colors resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-2">2. Your WhatsApp Number (for Clibo's follow-up):</label>
                <input
                  type="tel"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="(+27) 79 141 5159"
                  className="w-full bg-[#0f172a] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#4561d1] transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#3c666b] to-[#4561d1] hover:opacity-90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2 font-mono text-xs">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Clibo is processing request via MCP...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Ask Clibo to Solve This</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Clibo's Response:</h3>
              <div className="bg-[#0f172a] border border-[#3c666b]/40 rounded-2xl p-4 text-left text-sm text-slate-200 font-mono space-y-2">
                <p className="text-emerald-400 font-bold">✓ "Yes, I can do that!"</p>
                <p className="text-xs text-[#9baeb0] leading-relaxed">
                  "I've logged your request for <span className="text-white">'{problemInput}'</span>. I will check your live spreadsheets via MCP and get back to you on WhatsApp (<span className="text-white">{whatsappNumber}</span>) immediately with a voice note, call, or message."
                </p>
              </div>
              <button
                onClick={() => { setSubmitted(false); setProblemInput(''); setWhatsappNumber(''); }}
                className="text-xs font-mono text-[#4561d1] hover:underline pt-2"
              >
                Test another scenario →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
