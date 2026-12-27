import React, { useState } from 'react';
import { ArrowRight, Check, MessageSquare, Bot, X, Sparkles, Apple, Stethoscope, Truck, PlusCircle } from 'lucide-react';
import { RotatingImage } from './RotatingImage';

interface AutomationItem {
  title: string;
  detail: string;
}

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

interface IndustryCardData {
  id: string;
  badge?: string;
  image: string;
  images?: string[];
  title: string;
  shortDescription: string;
  ctaLabel: string;
  automations: AutomationItem[];
  chatExample: {
    user: string;
    ai: string;
  };
  whatsappPrefill: string;
  isCustom?: boolean;
}

const industries: IndustryCardData[] = [
  {
    id: 'farms',
    badge: 'Built in Ceres',
    image: '/assets/packHouse.png',
    images: [
      '/assets/packHouse.png',
      '/assets/packHouse1.png',
      '/assets/packHouse3.png',
      '/assets/packHouse4.png',
    ],
    title: 'Farms & Packhouses',
    shortDescription: 'Turn Afrikaans and English voice notes from the orchard into live bin counts, spray logs, and driver dispatch schedules—automatically synced to your spreadsheets.',
    ctaLabel: 'See Farm Workflow',
    automations: [
      {
        title: '1. Orchard-to-Office Comms',
        detail: 'Answers calls and transcribes/processes Afrikaans & English voice notes from foremen and chemical reps 24/7.',
      },
      {
        title: '2. Bin & Cold-Chain Sync',
        detail: 'Reads and updates existing Excel/Google Sheets for bin counts, packhouse intake slots, and export truck schedules.',
      },
      {
        title: '3. Compliance & Admin',
        detail: 'Converts WhatsApp messages or delivery note photos into structured job cards and spray logs.',
      },
    ],
    chatExample: {
      user: 'Môre, ons het 35 bins Royal Gala klaar by Blok 4. Kan die trok 07:00 laai?',
      ai: "Dankie! Ek het 35 bins Royal Gala vir Blok 4 aangeteken in die Packhouse Intake Sheet en 'n WhatsApp-bevestiging aan die drywer gestuur vir 07:00 môreoggend.",
    },
    whatsappPrefill: 'Hi ClayBytes, I want to book an On-Farm Walkthrough in Ceres / Test Farm Demo on WhatsApp',
  },
  {
    id: 'clinics',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
    title: 'Dentists & Clinics',
    shortDescription: 'Never miss a patient call. Clibo answers questions 24/7, books and reschedules appointments via WhatsApp, and sends automated reminders straight from your calendar.',
    ctaLabel: 'See Clinic Workflow',
    automations: [
      {
        title: '1. 24/7 Patient Reception',
        detail: 'Handles inbound calls and after-hours WhatsApp inquiries without tying up front-desk staff.',
      },
      {
        title: '2. Smart Booking & Rescheduling',
        detail: 'Checks live schedule spreadsheets/calendars to book, move, or cancel slots automatically.',
      },
      {
        title: '3. No-Show Reduction',
        detail: 'Sends automated WhatsApp appointment reminders and pre-visit instructions.',
      },
    ],
    chatExample: {
      user: 'Hi, can I move my dental cleaning tomorrow from 10:00 to Thursday afternoon?',
      ai: "Hi Sarah! I've moved your cleaning to Thursday at 14:30 with Dr. Van Wyk and updated the practice calendar. Reply YES to confirm.",
    },
    whatsappPrefill: 'Hi ClayBytes, I would like to Test Clinic Demo on WhatsApp for my dental practice.',
  },
  {
    id: 'logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    title: 'Transport & Logistics',
    shortDescription: 'Automate load confirmations, update delivery trackers in real time, and send instant digital waybills to drivers on the road without manual back-office chasing.',
    ctaLabel: 'See Fleet Workflow',
    automations: [
      {
        title: '1. Driver Dispatch & Load Confirmations',
        detail: 'Sends route details and load allocations directly to drivers via WhatsApp.',
      },
      {
        title: '2. Live Sheet Sync',
        detail: 'Updates dispatch spreadsheets automatically as drivers confirm pickup, transit, or drop-off.',
      },
      {
        title: '3. Instant Paperwork',
        detail: 'Generates and sends waybills and POD (Proof of Delivery) summaries in seconds.',
      },
    ],
    chatExample: {
      user: 'Loaded at Ceres Cold Store. 24 pallets pears departing for Cape Town Harbour.',
      ai: "Copy that. Dispatch Sheet updated to 'In Transit' (14:15). Digital waybill #WB-884 sent to you and the receiving depot.",
    },
    whatsappPrefill: 'Hi ClayBytes, I would like to Test Fleet Demo on WhatsApp for our transport vehicles.',
  },
  {
    id: 'custom',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
    title: 'Your Industry Next',
    shortDescription: 'Running a trade business, depot, or service team? If your business runs on calls, WhatsApp, and spreadsheets, we can configure Clibo for your exact workflow in days.',
    ctaLabel: 'Request a Custom Workflow',
    automations: [],
    chatExample: { user: '', ai: '' },
    whatsappPrefill: "Hi ClayBytes, I'd like to see how Clibo can automate workflows for my industry.",
    isCustom: true,
  },
];

export const IndustryGrid: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryCardData | null>(null);

  const handleCardClick = (ind: IndustryCardData) => {
    if (ind.isCustom) {
      window.open(
        `https://wa.me/27791415159?text=${encodeURIComponent(ind.whatsappPrefill)}`,
        '_blank'
      );
    } else {
      setSelectedIndustry(ind);
    }
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto space-y-16 relative">
      {/* Section Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400 font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SCALABLE USE-CASE ECOSYSTEM</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Built for Real Work, <span className="bg-gradient-to-r from-emerald-400 to-[#4561d1] bg-clip-text text-transparent">Not Just Desk Jobs</span>
        </h2>
        <p className="text-sm sm:text-base text-[#9baeb0] leading-relaxed">
          From Ceres orchards to busy medical practices, Clibo connects to your existing spreadsheets and handles calls, WhatsApp messages, and admin 24/7.
        </p>
      </div>

      {/* 4-Column Responsive Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {industries.map((ind) => (
          <div
            key={ind.id}
            onClick={() => handleCardClick(ind)}
            className="group relative bg-[#0b1120] border border-[#3c666b]/35 hover:border-emerald-400/80 rounded-3xl p-5 flex flex-col justify-between space-y-5 transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-xl shadow-slate-950/50 backdrop-blur-xl"
          >
            {/* Top 16:9 Image Container */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
              <RotatingImage
                images={ind.images}
                fallbackImage={ind.image}
                alt={ind.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent opacity-80 z-10 pointer-events-none" />

              {/* Optional Corner Badge */}
              {ind.badge ? (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-[10px] font-mono shadow-md tracking-wide z-20">
                  {ind.badge}
                </div>
              ) : null}

              {ind.isCustom ? (
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#4561d1] flex items-center justify-center text-white shadow-lg">
                  <PlusCircle className="w-4 h-4" />
                </div>
              ) : null}
            </div>

            {/* Title & 2-Line Outcome Description */}
            <div className="space-y-2 flex-1">
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                {ind.title}
              </h3>
              <p className="text-xs text-[#9baeb0] leading-relaxed line-clamp-3">
                {ind.shortDescription}
              </p>
            </div>

            {/* Clear CTA Trigger */}
            <div className="pt-3 border-t border-[#3c666b]/20 flex items-center justify-between text-xs font-mono font-bold text-emerald-400 group-hover:text-emerald-300">
              <span>{ind.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Detail Modal / Drawer */}
      {selectedIndustry && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="absolute inset-0"
            onClick={() => setSelectedIndustry(null)}
          />
          <div className="relative z-10 w-full max-w-4xl bg-[#0b1120] border-2 border-emerald-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    Interactive Workflow Preview
                  </span>
                  {selectedIndustry.badge && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                      {selectedIndustry.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedIndustry.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedIndustry(null)}
                className="w-10 h-10 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Split Content: Left Automations, Right WhatsApp Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Left: Key Automations */}
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-4">
                <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Key Automated Workflows:
                </h4>
                <div className="space-y-3">
                  {selectedIndustry.automations.map((auto, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                      <h5 className="text-xs font-mono font-bold text-emerald-400">{auto.title}</h5>
                      <p className="text-xs text-slate-300 leading-relaxed">{auto.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Simulated WhatsApp Chat Preview */}
              <div className="bg-gradient-to-br from-[#0e172a] to-[#070d1a] border border-emerald-500/30 p-5 rounded-2xl space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-300">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Simulated WhatsApp AI Chat Preview:</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    {/* User / Foreman Message */}
                    <div className="bg-slate-900/90 border border-slate-700/80 p-3.5 rounded-2xl rounded-tl-sm space-y-1 max-w-[90%]">
                      <span className="text-[10px] font-mono font-bold text-slate-400 block">
                        {selectedIndustry.id === 'farms' ? 'Orchard Foreman' : selectedIndustry.id === 'clinics' ? 'Patient' : 'Truck Driver'} (Voice Note / Text):
                      </span>
                      <p className="text-xs text-white italic">"{selectedIndustry.chatExample.user}"</p>
                    </div>

                    {/* Clibo AI Reply */}
                    <div className="bg-emerald-950/40 border border-emerald-500/40 p-3.5 rounded-2xl rounded-tr-sm space-y-1 ml-auto max-w-[90%]">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-300">
                        <Bot className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Clibo AI Automated Reply &amp; Sheet Sync:</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">{selectedIndustry.chatExample.ai}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Zero manual paperwork</span>
                  <span className="text-emerald-400 font-bold">● Instant Sync</span>
                </div>
              </div>
            </div>

            {/* Modal Primary CTA */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#9baeb0]">
                Ready to deploy this exact workflow for your team in days?
              </span>
              <a
                href={`https://wa.me/27791415159?text=${encodeURIComponent(selectedIndustry.whatsappPrefill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#4561d1] hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs font-mono tracking-wide transition-all shadow-lg shadow-emerald-500/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{selectedIndustry.whatsappPrefill.split('/')[0]} →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
