import React from 'react';
import { Zap, MessageSquare } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0f172a]/80 border-b border-[#3c666b]/30">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Name & Icon */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3c666b] to-[#4561d1] flex items-center justify-center shadow-lg shadow-[#3c666b]/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-white tracking-tight">ClayBytes</span>
            <span className="text-[10px] font-mono block text-[#9baeb0] tracking-wider uppercase">Ceres • Witzenberg</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['home', 'about', 'products', 'price', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`capitalize transition-colors pb-1 border-b-2 ${
                activeTab === tab
                  ? 'text-white border-[#4561d1]'
                  : 'text-[#9baeb0] border-transparent hover:text-white'
              }`}
            >
              {tab === 'products' ? 'Products & Solutions' : tab}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/27820000000?text=Hi%20ClayBytes,%20I%20want%20to%20test%20Clibo%20AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3c666b]/20 hover:bg-[#3c666b]/30 border border-[#3c666b]/40 text-white text-xs font-mono transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </header>
  );
};
