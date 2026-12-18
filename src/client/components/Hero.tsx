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
        <div className="inline-flex items-center gap-2 px-3 py-4.5 rounded-full bg-[#7bb6bd]/20 border border-[#3c666b]/40 text-xs font-mono text-white">
         { /* <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> */}
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-white leading-tight">Clibo AI • Voice, WhatsApp, E-mail, Phone-calls &amp; Document Operations</span>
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
        </div>
      </div>
    </section>
  );
};
