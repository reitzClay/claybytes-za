import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="price" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Transparent ZAR Pricing</span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Simple 3-Tier <span className="text-emerald-400">Value Model</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9baeb0]">
          No hidden USD exchange rates or complex enterprise lock-ins. Designed for South African businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Tier 1 */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono px-3 py-1 bg-[#3c666b]/20 text-white rounded-full border border-[#3c666b]/40">Tier 1</span>
            <h3 className="text-2xl font-bold text-white">Once-Off Setup</h3>
            <div className="text-3xl font-extrabold text-white">
              R7,500 <span className="text-xs font-normal text-[#9baeb0]">once-off</span>
            </div>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Immediate upfront onboarding covering price list/CSV indexing, WhatsApp Business API wire-up, and LiveKit voice line configuration.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-[#3c666b]/20">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Spreadsheet &amp; SOP indexing via MCP</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> WhatsApp Business API integration</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> POPIA-ready lead logging setup</li>
            </ul>
          </div>
          <a href="#contact" className="w-full py-3 rounded-xl bg-[#3c666b]/20 hover:bg-[#3c666b]/30 border border-[#3c666b]/40 text-white text-xs font-mono font-bold text-center transition-all block">
            Get Started
          </a>
        </div>

        {/* Tier 2 */}
        <div className="bg-[#0b1120] border-2 border-[#4561d1] p-8 rounded-3xl space-y-6 flex flex-col justify-between relative shadow-xl shadow-[#4561d1]/10">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#4561d1] text-white text-[10px] font-mono rounded-full uppercase tracking-wider">
            Most Popular
          </div>
          <div className="space-y-4">
            <span className="text-xs font-mono px-3 py-1 bg-[#4561d1]/20 text-indigo-300 rounded-full border border-[#4561d1]/40">Tier 2</span>
            <h3 className="text-2xl font-bold text-white">Monthly Retainer</h3>
            <div className="text-3xl font-extrabold text-white">
              R2,450 <span className="text-xs font-normal text-[#9baeb0]">/ month</span>
            </div>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Predictable recurring MRR covering Cloudflare CPT/JNB edge hosting, voice minutes, WhatsApp message relay, and 24/7 monitoring.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-[#3c666b]/20">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Cloudflare Edge Hosting (CPT/JNB)</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Unlimited seasonal CSV updates</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> 24/7 uptime &amp; voice monitoring</li>
            </ul>
          </div>
          <a href="#contact" className="w-full py-3 rounded-xl bg-[#4561d1] hover:opacity-90 text-white text-xs font-mono font-bold text-center transition-all block shadow-lg">
            Start Monthly Plan
          </a>
        </div>

        {/* Tier 3 */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono px-3 py-1 bg-[#3c666b]/20 text-white rounded-full border border-[#3c666b]/40">Tier 3</span>
            <h3 className="text-2xl font-bold text-white">Custom Enterprise</h3>
            <div className="text-3xl font-extrabold text-white">
              Custom <span className="text-xs font-normal text-[#9baeb0]">quote</span>
            </div>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              When co-ops or workshop groups outgrow spreadsheets, leverage 15+ years engineering for custom portals and Android field apps.
            </p>
            <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-[#3c666b]/20">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Custom database &amp; ERP integrations</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Native Android field inspection apps</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Dedicated enterprise SLA</li>
            </ul>
          </div>
          <a href="#contact" className="w-full py-3 rounded-xl bg-[#3c666b]/20 hover:bg-[#3c666b]/30 border border-[#3c666b]/40 text-white text-xs font-mono font-bold text-center transition-all block">
            Contact Engineering
          </a>
        </div>
      </div>
    </section>
  );
};
