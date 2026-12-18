import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Products } from './components/Products';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#0f172a] text-[#9baeb0] relative overflow-x-hidden font-sans">
      {/* Glow background atmosphere */}
      <div className="glow-bg top-0 left-1/4" />
      <div className="glow-bg bottom-1/3 right-1/4" />

      {/* Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Products />
        <Pricing />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
