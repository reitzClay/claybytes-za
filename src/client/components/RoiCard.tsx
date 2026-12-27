import React, { useState, useEffect } from 'react';
import { Calculator, TrendingUp, AlertTriangle, CheckCircle, ArrowRight, Sparkles, Send, Check } from 'lucide-react';

export const RoiCard: React.FC = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(12);
  const [hourlyRate, setHourlyRate] = useState<number>(250);
  const [bottleneck, setBottleneck] = useState<string>('spray_records');
  const [customBottleneckText, setCustomBottleneckText] = useState<string>('');
  const [customSaved, setCustomSaved] = useState<boolean>(false);
  const [isSavingCustom, setIsSavingCustom] = useState<boolean>(false);
  const [isCalculatedByAi, setIsCalculatedByAi] = useState<boolean>(false);

  // Listen for LiveKit / AI-driven calculator triggers mid-call
  useEffect(() => {
    const handleAiEvent = (e: any) => {
      if (e.detail) {
        if (e.detail.hoursPerWeek) setHoursPerWeek(Number(e.detail.hoursPerWeek));
        if (e.detail.hourlyRateZar) setHourlyRate(Number(e.detail.hourlyRateZar));
        if (e.detail.bottleneckType) setBottleneck(e.detail.bottleneckType);
        setIsCalculatedByAi(true);
        setTimeout(() => setIsCalculatedByAi(false), 5000);
      }
    };

    window.addEventListener('clibo_roi_calculated', handleAiEvent);
    return () => window.removeEventListener('clibo_roi_calculated', handleAiEvent);
  }, []);

  const annualHoursWasted = hoursPerWeek * 52;
  const annualCostZar = Math.round(annualHoursWasted * hourlyRate);
  const hoursSavedYearly = Math.round(annualHoursWasted * 0.85);
  const netSavingsZar = Math.round(annualCostZar * 0.85);
  const weeklyWasted = annualCostZar / 52;
  const paybackWeeks = Math.max(1.2, Math.round((11500 / (weeklyWasted * 0.85)) * 10) / 10);

  const formatZar = (val: number) => `R${val.toLocaleString('en-ZA')}`;

  const bottlenecks = [
    { id: 'spray_records', label: 'Packhouse Spray & Cold Rooms' },
    { id: 'missed_calls', label: 'Workshop Missed Calls & Quotes' },
    { id: 'invoicing', label: 'Manual Invoices & CSV Capture' },
    { id: 'general_admin', label: 'Field Supervisor Phone Intake' },
    { id: 'custom', label: 'Other / Custom Bottleneck' },
  ];

  const handleSaveCustomBottleneck = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!customBottleneckText.trim() || isSavingCustom) return;

    setIsSavingCustom(true);
    try {
      await fetch('/api/log-bottleneck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bottleneck: customBottleneckText.trim(),
          hoursPerWeek,
          hourlyRate,
          annualLoss: annualCostZar,
        }),
      });
      setCustomSaved(true);
      setTimeout(() => setCustomSaved(false), 6000);
    } catch (err) {
      console.error('Failed to log bottleneck:', err);
    } finally {
      setIsSavingCustom(false);
    }
  };

  return (
    <div
      id="roi-calculator"
      className={`relative max-w-4xl mx-auto rounded-3xl bg-[#0b1120]/90 border-2 transition-all duration-500 overflow-hidden backdrop-blur-xl p-6 sm:p-10 shadow-2xl ${
        isCalculatedByAi
          ? 'border-emerald-400 shadow-emerald-500/20 ring-4 ring-emerald-500/30 scale-[1.01]'
          : 'border-[#4561d1]/40 shadow-[#4561d1]/10 hover:border-[#4561d1]/80'
      }`}
    >
      {/* Background glow highlights */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4561d1]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-800 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-bold tracking-wide">
            <Calculator className="w-3.5 h-3.5" />
            <span>INTERACTIVE ROI &amp; BOTTLENECK CALCULATOR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            See What Manual Deskless Admin is Costing You
          </h2>
          <p className="text-xs sm:text-sm text-[#9baeb0]">
            Drag the sliders or let Clibo calculate your numbers live during your voice session.
          </p>
        </div>

        {isCalculatedByAi ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-mono font-bold animate-pulse">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Calculated Live by Clibo!</span>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 relative z-10">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Bottleneck Category Selector */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              Where is the bottleneck?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {bottlenecks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setBottleneck(item.id)}
                  className={`text-left text-xs px-3.5 py-2.5 rounded-xl border transition-all ${
                    bottleneck === item.id
                      ? 'bg-[#4561d1]/20 border-emerald-400 text-white font-bold shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Custom Bottleneck Text Input */}
            {bottleneck === 'custom' && (
              <form onSubmit={handleSaveCustomBottleneck} className="pt-2 space-y-2 animate-in fade-in duration-300">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customBottleneckText}
                    onChange={(e) => setCustomBottleneckText(e.target.value)}
                    placeholder="Describe your bottleneck (e.g. Weighbridge slips, dental recalls...)"
                    className="flex-1 bg-slate-900/90 border border-emerald-500/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    type="submit"
                    disabled={isSavingCustom || !customBottleneckText.trim()}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit</span>
                  </button>
                </div>
                {customSaved ? (
                  <p className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Insight captured! Clayton &amp; Clibo will design automation for this.</span>
                  </p>
                ) : (
                  <p className="text-[10px] text-slate-500 font-mono">
                    Tell us what is broken in your operations so we know what solution to engineer next.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Hours Slider */}
          <div className="space-y-3 bg-slate-900/70 border border-slate-800 p-5 rounded-2xl">
            <div className="flex justify-between items-center text-sm">
              <span className="font-bold text-white">Hours spent per week on repetitive admin:</span>
              <span className="font-mono font-extrabold text-emerald-400 text-lg bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-500/30">
                {hoursPerWeek} hrs / wk
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="40"
              step="1"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>2 hrs (Part-time)</span>
              <span>20 hrs (Heavy bottleneck)</span>
              <span>40 hrs (Full-time role)</span>
            </div>
          </div>

          {/* Hourly Rate Slider */}
          <div className="space-y-3 bg-slate-900/70 border border-slate-800 p-5 rounded-2xl">
            <div className="flex justify-between items-center text-sm">
              <span className="font-bold text-white">Average hourly rate of person handling it:</span>
              <span className="font-mono font-extrabold text-[#60a5fa] text-lg bg-blue-950/60 px-2.5 py-0.5 rounded-lg border border-blue-500/30">
                {formatZar(hourlyRate)} / hr
              </span>
            </div>
            <input
              type="range"
              min="120"
              max="800"
              step="20"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>R120 (Admin clerk)</span>
              <span>R350 (Packhouse / Site supervisor)</span>
              <span>R800 (Owner / Lead engineer)</span>
            </div>
          </div>
        </div>

        {/* Results Card Column */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#131b2e] to-[#0b1120] border-2 border-slate-700/60 space-y-6">
          <div className="space-y-5">
            {/* Wasted Cost */}
            <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1">
              <div className="flex items-center gap-1.5 text-rose-400 text-xs font-mono font-bold uppercase">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Annual Payroll Wasted</span>
              </div>
              <div className="text-3xl font-extrabold text-white tracking-tight">
                {formatZar(annualCostZar)}
                <span className="text-xs text-rose-300 font-normal"> / year</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {annualHoursWasted} hours burned on manual paperwork &amp; phone calls.
              </p>
            </div>

            {/* Savings with ClayBytes */}
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold uppercase">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Net Annual Savings with Clibo</span>
              </div>
              <div className="text-3xl font-extrabold text-emerald-400 tracking-tight">
                {formatZar(netSavingsZar)}
                <span className="text-xs text-emerald-300 font-normal"> / year (85%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-300 pt-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Recovers ~{hoursSavedYearly} productive hours for high-margin work.</span>
              </div>
            </div>

            {/* Payback period */}
            <div className="flex justify-between items-center px-2 text-xs font-mono">
              <span className="text-slate-400">Estimated Payback Period:</span>
              <span className="text-white font-bold bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                ~{paybackWeeks} Weeks
              </span>
            </div>
          </div>

          <a
            href="#contact"
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-[#4561d1] hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02]"
          >
            <span>Stop Wasting {formatZar(annualCostZar)} →</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
