import React from 'react';
import { Apple, Wrench, Stethoscope, Check } from 'lucide-react';

export const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-mono text-[#4561d1] uppercase tracking-wider">Products &amp; Solutions</span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Eliminating Daily Bottlenecks for <span className="text-[#4561d1]">Deskless Teams</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9baeb0]">
          Clibo connects directly to your existing spreadsheets, price lists, and job cards via MCP, turning missed calls into automated WhatsApp revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Pillar 1 */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Apple className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Agri &amp; Packhouse Ops</h3>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Export schedules, pallet counts, and intake SOPs trapped in Excel. Clibo answers buyer inquiries 24/7 and dispatches instant WhatsApp summaries.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 24/7 buyer &amp; grower inquiry line</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Live CSV cold-storage &amp; pallet lookups</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Instant WhatsApp intake summaries</li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#3c666b]/20 text-xs font-mono text-emerald-400">
            Witzenberg Beachhead Focus
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#3c666b]/20 border border-[#3c666b]/40 flex items-center justify-center text-[#3c666b]">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Workshops &amp; Field Ops</h3>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Missed calls while mechanics are under vehicles. Clibo checks parts pricing CSVs, books service bays, and sends itemized quotes to customer WhatsApp.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#3c666b]" /> Missed call rescue &amp; receptionist</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#3c666b]" /> Parts pricing spreadsheet integration</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#3c666b]" /> Instant service bay booking &amp; quotes</li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#3c666b]/20 text-xs font-mono text-[#3c666b]">
            SA ServiceTitan Alternative
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#4561d1]/20 border border-[#4561d1]/40 flex items-center justify-center text-[#4561d1]">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Dental &amp; Healthcare</h3>
            <p className="text-xs text-[#9baeb0] leading-relaxed">
              Front-desk overflow and after-hours booking requests. Clibo manages schedules and delivers POPIA-ready patient intake forms directly to WhatsApp.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#4561d1]" /> After-hours appointment booking</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#4561d1]" /> POPIA-compliant patient intake</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#4561d1]" /> Automated consultation reminders</li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#3c666b]/20 text-xs font-mono text-[#4561d1]">
            POPIA Compliant Intake
          </div>
        </div>
      </div>
    </section>
  );
};
