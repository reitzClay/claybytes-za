import React from 'react';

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
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3c666b] to-[#4561d1] flex items-center justify-center shadow-lg shadow-[#3c666b]/20 group-hover:scale-105 transition-transform p-2">
            <img src="/assets/claybytes_minimal.png" alt="ClayBytes" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-white tracking-tight">ClayBytes</span>
          </div>
        </div>

        {/* Navigation Links */}
        {/* <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button
            onClick={() => setActiveTab('home')}
            className="capitalize transition-colors pb-1 border-b-2 text-white border-[#4561d1]"
          >
            Home
          </button>
        </nav> */}

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/27791415159?text=Hi%20ClayBytes,%20I%20have%20an%20operational%20problem%20in%20my%20business%20and%20would%20like%20a%20solution%20and%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#3c666b]/20 hover:bg-[#3c666b]/35 border border-[#3c666b]/40 text-white text-xs font-mono transition-all group"
          >
            <img
              src="/assets/whatsapp.png"
              alt="WhatsApp"
              className="w-4 h-4 object-contain group-hover:scale-110 transition-transform"
            />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </header>
  );
};
