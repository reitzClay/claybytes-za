import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles, MessageSquare } from 'lucide-react';

export const WhatsAppDispatchCard: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [demoType, setDemoType] = useState<'packhouse_briefing' | 'sme_quote' | 'general'>('packhouse_briefing');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    setStatus('loading');
    setResponseMsg('');

    try {
      const res = await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toPhone: phone,
          recipientName: name || 'Friend',
          demoType,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setResponseMsg('WhatsApp company briefing dispatched! Check your phone.');
        setPhone('');
      } else {
        setStatus('error');
        setResponseMsg(data.error || 'Failed to dispatch WhatsApp message. Please check the number.');
      }
    } catch (err: any) {
      setStatus('error');
      setResponseMsg(err.message || 'Network error occurred. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 rounded-2xl bg-[#0b1120]/90 border border-[#3c666b]/40 shadow-2xl backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#4561d1]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div className="text-left">
          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2">
            Send Live Company Profile to Your WhatsApp
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
              INSTANT
            </span>
          </h3>
          <p className="text-xs text-[#9baeb0]">
            Experience how Clibo dispatches real-time briefings and quotes straight to your phone.
          </p>
        </div>
      </div>

      <form onSubmit={handleSend} className="space-y-4 text-left">
        {/* Demo Selector */}
        <div className="grid grid-cols-3 gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => setDemoType('packhouse_briefing')}
            className={`py-2 px-2 rounded-xl border transition-all text-center ${
              demoType === 'packhouse_briefing'
                ? 'bg-[#3c666b]/30 border-emerald-400 text-white font-bold'
                : 'bg-[#0f172a]/60 border-[#3c666b]/20 text-[#9baeb0] hover:text-white'
            }`}
          >
            🍎 Packhouse Ops
          </button>
          <button
            type="button"
            onClick={() => setDemoType('sme_quote')}
            className={`py-2 px-2 rounded-xl border transition-all text-center ${
              demoType === 'sme_quote'
                ? 'bg-[#3c666b]/30 border-emerald-400 text-white font-bold'
                : 'bg-[#0f172a]/60 border-[#3c666b]/20 text-[#9baeb0] hover:text-white'
            }`}
          >
            🔧 SME &amp; Workshop
          </button>
          <button
            type="button"
            onClick={() => setDemoType('general')}
            className={`py-2 px-2 rounded-xl border transition-all text-center ${
              demoType === 'general'
                ? 'bg-[#3c666b]/30 border-emerald-400 text-white font-bold'
                : 'bg-[#0f172a]/60 border-[#3c666b]/20 text-[#9baeb0] hover:text-white'
            }`}
          >
            ⚙️ Company Info
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-[#9baeb0] mb-1">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Johan or Sarah"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f172a]/80 border border-[#3c666b]/30 text-white text-xs placeholder:text-[#9baeb0]/40 focus:outline-none focus:border-[#4561d1] transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#9baeb0] mb-1">WhatsApp Number *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 082 123 4567"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0f172a]/80 border border-[#3c666b]/30 text-white text-xs placeholder:text-[#9baeb0]/40 focus:outline-none focus:border-[#4561d1] transition-colors"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#3c666b] to-[#4561d1] hover:opacity-95 text-white text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#4561d1]/20 transition-all disabled:opacity-50 cursor-pointer"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>DISPATCHING VIA META EDGE...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-emerald-400" />
              <span>SEND BRIEFING TO MY WHATSAPP</span>
            </>
          )}
        </button>

        {/* Status Alerts */}
        {status === 'success' && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{responseMsg}</span>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{responseMsg}</span>
          </div>
        )}
      </form>
    </div>
  );
};
