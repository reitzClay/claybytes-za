import React from 'react';
import { ShieldCheck, Cpu, Building2, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-mono text-[#3c666b] uppercase tracking-wider">About ClayBytes</span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Engineering Excellence Rooted in <span className="text-[#3c666b]">Witzenberg</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9baeb0]">
          ClayBytes (Pty) Ltd is a B-BBEE Level 1 vertical AI and automation provider founded by senior fullstack and automation engineers with over 15 years of enterprise software experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#3c666b]/20 border border-[#3c666b]/40 flex items-center justify-center text-[#3c666b]">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">15+ Years Architecture</h3>
          <p className="text-xs text-[#9baeb0] leading-relaxed">
            From industrial automation (ex-ABB) to high-throughput cloud edge systems, we build robust software that stands up to demanding operational environments.
          </p>
        </div>

        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4561d1]/20 border border-[#4561d1]/40 flex items-center justify-center text-[#4561d1]">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Local SA Beachhead</h3>
          <p className="text-xs text-[#9baeb0] leading-relaxed">
            Headquartered in Ceres, Witzenberg, we understand South African business realities—from WhatsApp-first communication to load shedding resilience and POPIA compliance.
          </p>
        </div>

        <div className="bg-[#0b1120] border border-[#3c666b]/30 p-8 rounded-3xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">B-BBEE Level 1</h3>
          <p className="text-xs text-[#9baeb0] leading-relaxed">
            Proudly B-BBEE Level 1 Contributor (CIPC Reg: 2026/960006/07), enabling seamless procurement for South African enterprises and co-operatives.
          </p>
        </div>
      </div>
    </section>
  );
};
