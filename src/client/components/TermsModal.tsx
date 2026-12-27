import React from 'react';
import { ShieldCheck, X, Mic, Lock, FileText, Check } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: (triggerVoiceCall?: boolean) => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onAccept }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#0b1120] border-2 border-[#4561d1] p-6 sm:p-8 space-y-6 shadow-2xl shadow-[#4561d1]/30 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background glow atmosphere */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>POPIA &amp; VOICE AI COMPLIANCE</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Terms &amp; Voice Consent Required
          </h2>
          <p className="text-xs sm:text-sm text-[#9baeb0]">
            Please review and accept our POPIA Privacy Terms before initiating live voice interaction with Clibo AI.
          </p>
        </div>

        {/* Key Terms Highlights */}
        <div className="space-y-3 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl text-xs text-slate-300">
          <div className="flex items-start gap-2.5">
            <Mic className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Real-Time Voice AI Processing:</strong>
              <p className="text-[#9baeb0] text-[11px] mt-0.5">
                Your microphone audio is processed in real time via encrypted WebRTC streams for conversational AI responses.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 border-t border-slate-800/80 pt-2.5">
            <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">POPIA &amp; Data Protection:</strong>
              <p className="text-[#9baeb0] text-[11px] mt-0.5">
                We strictly adhere to South Africa’s POPIA guidelines. Your operational inputs, quotes, and personal info are never sold or shared with 3rd parties.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 border-t border-slate-800/80 pt-2.5">
            <FileText className="w-4 h-4 text-[#4561d1] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Audit Consent Record:</strong>
              <p className="text-[#9baeb0] text-[11px] mt-0.5">
                Accepting logs an audit timestamp and session ID to enable live voice services.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={() => onAccept(true)}
            className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#4561d1] hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-500/20 hover:scale-[1.01] transition-all cursor-pointer"
          >
            <Check className="w-4 h-4 text-slate-950" />
            <span>Accept &amp; Start Voice Call</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white font-bold text-xs font-mono transition-colors cursor-pointer shrink-0"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};
