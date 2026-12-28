import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstantProposalCard } from './components/InstantProposalCard';
import { IntegrationSection } from './components/IntegrationSection';
import { RoadmapSection } from './components/RoadmapSection';
import { TrustCarousel } from './components/TrustCarousel';
import { Footer } from './components/Footer';
import { ShieldAlert, Check, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [termsAccepted, setTermsAccepted] = useState<boolean>(() => {
    return localStorage.getItem('clibo_terms_accepted') === 'true';
  });

  useEffect(() => {
    if (termsAccepted) {
      document.body.classList.add('terms-accepted');
    } else {
      document.body.classList.remove('terms-accepted');
    }
  }, [termsAccepted]);

  const handleAcceptTerms = (triggerVoice: boolean = true) => {
    localStorage.setItem('clibo_terms_accepted', 'true');
    setTermsAccepted(true);

    if (triggerVoice) {
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('clibo_trigger_voice'));
      }, 150);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-[#9baeb0] relative overflow-x-hidden font-sans">
      {/* Glow background atmosphere */}
      <div className="glow-bg top-0 left-1/4" />
      <div className="glow-bg bottom-1/3 right-1/4" />

      {/* Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="relative z-10 space-y-16">
        <Hero
          termsAccepted={termsAccepted}
          onRequireTerms={() => handleAcceptTerms(true)}
        />
        <RoadmapSection />
        <IntegrationSection />
        <div className="px-6">
          <InstantProposalCard />
        </div>
        <TrustCarousel />
      </main>

      {/* Terms & Conditions Acceptance Banner (Replaces badge until accepted) */}
      {!termsAccepted ? (
        <div
          onClick={() => handleAcceptTerms(true)}
          className="fixed bottom-6 right-6 sm:right-28 z-[9998] flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0b1120]/95 border-2 border-[#4561d1] text-white shadow-2xl shadow-[#4561d1]/40 backdrop-blur-xl cursor-pointer hover:scale-[1.02] hover:border-emerald-400 transition-all group max-w-sm sm:max-w-md animate-in fade-in slide-in-from-bottom-3 duration-300"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#3c666b] to-[#4561d1] shrink-0">
            <ShieldAlert className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>

          <div className="text-left flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-white tracking-tight">Accept T&amp;Cs to Talk to Clibo</span>
              <span className="text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                REQUIRED
              </span>
            </div>
            <p className="text-[10px] text-[#9baeb0] leading-snug mt-0.5">
              Click to accept POPIA &amp; Clibo AI usage terms to enable live voice interaction.
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAcceptTerms(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-colors shrink-0"
          >
            <span>Accept</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
