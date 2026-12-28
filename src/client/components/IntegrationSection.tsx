import React, { useState } from 'react';
import { Code, Check, Copy, Sparkles, Terminal, Globe, PhoneCall, Database } from 'lucide-react';

export const IntegrationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const snippet = `<script src="https://claybytes.co.za/clibo-embed.js" data-tenant="your-business" async></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Flexible Deployment</span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          How Clients Get Clibo (Website or <span className="text-cyan-400">No Website</span>)
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9baeb0]">
          Whether your client has a bustling e-commerce site or runs entirely on a phone number and WhatsApp, Clibo plugs right into their workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Option A: With Website */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/40">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">1. For Businesses With a Website</h3>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Your client's web developer drops a single lightweight script tag into their site footer. Clibo appears instantly as a live voice &amp; chat assistant.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> Works on WordPress, Shopify, Wix &amp; Custom HTML</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> 30-second zero-friction deployment</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> Instant voice interaction &amp; chat transcript</li>
            </ul>
          </div>

          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 font-mono text-[11px] text-cyan-300 overflow-x-auto flex items-center justify-between gap-2">
            <code className="truncate">{snippet}</code>
            <button
              onClick={handleCopy}
              className="px-2.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shrink-0 cursor-pointer flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Option B: Without Website */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">2. For Offline / No-Website Businesses</h3>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Many local businesses (farms, mechanics, contractors) only have a phone number and WhatsApp. Clibo acts as their 24/7 AI Receptionist.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Answers inbound business calls &amp; WhatsApp voice notes</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Zero website required—runs on phone &amp; WhatsApp</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Instant lead &amp; quote dispatch to owner's inbox</li>
            </ul>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
            💡 Captures 100% of missed calls &amp; after-hours inquiries automatically.
          </div>
        </div>
      </div>

      {/* How Clibo Learns Their Data */}
      <div className="bg-[#0b1120] border-2 border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/40">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">How Clibo Learns Their Business Data</h3>
            <p className="text-xs text-[#9baeb0]">No manual developer database setup required.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase">Step 1</span>
            <h4 className="text-sm font-bold text-white">Drop Files to Clibo</h4>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Clients simply send their price lists, PDF catalogs, or FAQs directly to Clibo.
            </p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase">Step 2</span>
            <h4 className="text-sm font-bold text-white">Instant MCP Indexing</h4>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Clibo automatically indexes and embeds their data into secure edge vector memory.
            </p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase">Step 3</span>
            <h4 className="text-sm font-bold text-white">Live Search &amp; Quotes</h4>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              When customers ask questions, Clibo searches their live data and gives exact, accurate answers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
