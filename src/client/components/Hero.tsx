import React from 'react';
import { Mic, MessageSquare, FileText } from 'lucide-react';
import { WhatsAppDispatchCard } from './WhatsAppDispatchCard';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-16 pb-28 px-6 overflow-hidden">
      {/* Glow background atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#3c666b]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7bb6bd]/15 border border-[#3c666b]/40 text-xs font-mono text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-extrabold tracking-wide text-white">Clibo AI • Voice, WhatsApp, E-mail &amp; Document Ops</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Never Lose Another Job, Load, or Patient to a{' '}
          <span className="bg-gradient-to-r from-emerald-400 to-[#4561d1] bg-clip-text text-transparent">
            Missed Call
          </span>.
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#9baeb0] leading-relaxed">
          Clibo answers your deskless business calls 24/7, reads your existing spreadsheets and job cards, and sends quotes, bookings, and instant WhatsApp follow-ups straight to your customers.
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 max-w-4xl mx-auto text-left">
          <div className="p-5 rounded-2xl bg-[#0b1120]/80 border border-[#3c666b]/30 space-y-2 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-[#3c666b]/30 flex items-center justify-center text-emerald-400">
              <Mic className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">24/7 Voice AI Agent</h3>
            <p className="text-xs text-[#9baeb0]">Answers inbound calls instantly with natural human tone and instant query handling.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0b1120]/80 border border-[#3c666b]/30 space-y-2 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-[#3c666b]/30 flex items-center justify-center text-emerald-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">WhatsApp Dispatch</h3>
            <p className="text-xs text-[#9baeb0]">Sends quotes, booking links &amp; confirmations automatically straight to WhatsApp.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0b1120]/80 border border-[#3c666b]/30 space-y-2 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-[#3c666b]/30 flex items-center justify-center text-[#4561d1]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Spreadsheet Integration</h3>
            <p className="text-xs text-[#9baeb0]">Reads job cards, stock sheets &amp; syncs operational data without manual entry.</p>
          </div>
        </div>

        {/* Interactive Instant WhatsApp Company Details & Demo Dispatch Card */}
        <WhatsAppDispatchCard />
      </div>
    </section>
  );
};

