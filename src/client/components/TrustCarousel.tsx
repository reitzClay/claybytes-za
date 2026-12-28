import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Company {
  name: string;
  role: string;
  period: string;
  logo: string;
  url: string;
}

const companies: Company[] = [
  {
    name: 'ABB E-Mobility',
    role: 'Senior Embedded & Edge R&D',
    period: '2022',
    logo: '/assets/ABB.png',
    url: 'https://new.abb.com/benelux',
  },
  {
    name: 'DICTU (via TCS)',
    role: 'Spring Batch Modernization',
    period: '2025',
    logo: '/assets/DICTU.png',
    url: 'https://www.dictu.nl/',
  },
  {
    name: 'Tata Consultancy Services',
    role: 'Senior Java Systems Specialist',
    period: '2025',
    logo: '/assets/tcs.png',
    url: 'https://www.tcs.com',
  },
  {
    name: 'Belastingdienst (via Outtask)',
    role: 'Senior Full-Stack & OpenShift',
    period: '2024',
    logo: '/assets/belastingDienst.png',
    url: 'https://www.belastingdienst.nl',
  },
  {
    name: 'Omnia Retail',
    role: 'Dynamic Pricing Platform',
    period: '2022',
    logo: '/assets/omnia.png',
    url: 'https://www.omniaretail.com/',
  },
  {
    name: 'GarDsign',
    role: 'Lead Java & Quarkus Architect',
    period: '2023',
    logo: '/assets/garDsign.png',
    url: 'https://www.tekenjetuin.nl/',
  },
  {
    name: 'Eonics',
    role: 'Senior Full-Stack Java Engineer',
    period: '2024',
    logo: '/assets/eonics.png',
    url: 'https://eonics.nl/',
  },
  {
    name: 'Metropolitan Health (MHG)',
    role: 'IBM MQ & High-Compliance Systems',
    period: '2016 – 2017',
    logo: '/assets/mhg.jpg',
    url: 'https://www.metropolitan.co.za',
  },
  {
    name: 'Santam Insurance',
    role: 'Guidewire & CRM365 Core Integration',
    period: '2013 – 2015',
    logo: '/assets/santam.jpg',
    url: 'https://www.santam.co.za',
  },
  {
    name: 'i1Solutions',
    role: 'Senior Enterprise Java Specialist',
    period: '2016 – 2017',
    logo: '/assets/i1sol.png',
    url: 'https://i1solutions.co.za',
  },
  {
    name: 'Western Cape Premier',
    role: 'Department of the Premier',
    period: '2012',
    logo: '/assets/prem.jpg',
    url: 'https://www.westerncape.gov.za/department-premier-contact-us-0',
  },
];

export const TrustCarousel: React.FC = () => {
  // Duplicate array to achieve a seamless, continuous infinite scroll
  const marqueeItems = [...companies, ...companies];

  return (
    <section className="relative py-14 px-6 border-t border-b border-[#3c666b]/20 bg-[#0b1120]/75 backdrop-blur-md overflow-hidden">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3c666b]/20 border border-[#3c666b]/40 text-[11px] font-mono text-emerald-400 mb-2">
          <span>PROVEN ENTERPRISE TRACK RECORD</span>
        </div>
        <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
          17+ Years Engineering Mission-Critical Systems for Global &amp; SA Giants
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl mx-auto leading-relaxed">
          From industrial ABB automation and Dutch government platforms to top-tier South African insurance and healthcare.
        </p>
      </div>

      {/* Edge gradient masks for smooth fade-in/fade-out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#0b1120] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#0b1120] to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <div className="flex w-max animate-marquee items-center gap-8 sm:gap-10 py-4">
        {marqueeItems.map((company, index) => (
          <a
            key={`${company.name}-${index}`}
            href={company.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Visit ${company.name} (${company.url})`}
            className="flex flex-col items-center justify-between h-48 sm:h-52 w-64 sm:w-72 p-5 rounded-2xl bg-[#0f172a]/95 border border-[#3c666b]/35 shadow-xl hover:border-[#4561d1] hover:scale-105 hover:bg-[#131d35] transition-all duration-300 group shrink-0 cursor-pointer relative"
          >
            {/* External link indicator on hover */}
            <div className="absolute top-3 right-3 text-[#9baeb0]/40 group-hover:text-emerald-400 transition-colors">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>

            {/* Logo Container */}
            <div className="flex-1 w-full flex items-center justify-center p-3 rounded-xl bg-white/[0.04] group-hover:bg-white/[0.08] transition-colors">
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-24 sm:max-h-28 max-w-[210px] sm:max-w-[240px] w-auto h-auto object-contain opacity-90 group-hover:opacity-100 filter brightness-105 group-hover:brightness-125 transition-all duration-300"
                loading="lazy"
              />
            </div>

            {/* Role & Date Subtitle */}
            <div className="w-full mt-3 text-center flex items-center justify-between pt-2.5 border-t border-[#3c666b]/25 text-xs font-mono">
              <span className="text-white/90 font-semibold truncate max-w-[170px]" title={company.name}>
                {company.name}
              </span>
              <span className="text-emerald-400 font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/25">
                {company.period}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
