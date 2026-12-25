import React, { useState, useEffect, useRef } from 'react';
import { useSession, useAgent, useSessionMessages, useSessionContext } from '@livekit/components-react';
import { AgentSessionProvider } from '@/components/agents-ui/agent-session-provider';
import { AgentAudioVisualizerAura } from '@/components/agents-ui/agent-audio-visualizer-aura';
import { AgentControlBar } from '@/components/agents-ui/agent-control-bar';
import { StartAudioButton } from '@/components/agents-ui/start-audio-button';
import { AgentChatTranscript } from '@/components/agents-ui/agent-chat-transcript';
import { Mic } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NativeVoiceHeroProps {
  termsAccepted: boolean;
  onRequireTerms: () => void;
}

function NativeVoiceHeroInner({ termsAccepted, onRequireTerms }: NativeVoiceHeroProps) {
  const session = useSessionContext();
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { state: agentState } = useAgent();
  const { messages } = useSessionMessages(session);

  const sessionRef = useRef(session);
  sessionRef.current = session;

  useEffect(() => {
    if (!isActive) return;
    let cancelled = false;
    setError(null);
    sessionRef.current.start().catch((err) => {
      if (cancelled) return;
      console.error('Failed to start LiveKit session:', err);
      setError(err instanceof Error ? err.message : String(err));
      setIsActive(false);
    });
    return () => {
      cancelled = true;
      void sessionRef.current.end();
    };
  }, [isActive]);

  // Listen for global custom event 'clibo_trigger_voice'
  useEffect(() => {
    const handleTrigger = () => {
      if (!termsAccepted) {
        onRequireTerms();
        return;
      }
      setIsActive(true);
    };
    window.addEventListener('clibo_trigger_voice', handleTrigger);
    return () => window.removeEventListener('clibo_trigger_voice', handleTrigger);
  }, [termsAccepted, onRequireTerms]);

  const handleToggleSession = () => {
    if (!termsAccepted) {
      onRequireTerms();
      return;
    }
    setIsActive((prev) => {
      const next = !prev;
      if (!next) setError(null);
      return next;
    });
  };

  return (
    <div className="max-w-xl mx-auto relative z-20 space-y-6">
      {/* Main Aura Showcase Card */}
      <div
        onClick={() => {
          if (!isActive) handleToggleSession();
        }}
        className={cn(
          'group relative rounded-3xl overflow-hidden border-2 transition-all duration-300 shadow-2xl bg-slate-950/90 p-6 sm:p-8 backdrop-blur-2xl',
          isActive ? 'border-emerald-400 shadow-emerald-500/20' : 'border-emerald-500/40 hover:border-emerald-400 cursor-pointer hover:scale-[1.01]'
        )}
      >
        {/* Background Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-[#4561d1]/10 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center space-y-6">
          {/* Top Status Badge */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-emerald-300">
            <span className={cn('w-2 h-2 rounded-full', isActive ? 'bg-emerald-400 animate-ping' : 'bg-emerald-400 animate-pulse')} />
            <span>{isActive ? `Live Session Active (${agentState})` : 'Clibo Live Voice AI • Tap to Connect'}</span>
          </div>

          {/* Aura Visualizer */}
          <div className="w-full max-w-[320px] aspect-square relative flex items-center justify-center">
            <AgentAudioVisualizerAura
              size="x2"
              color="#11D5F9"
              colorShift={0.3}
              state={isActive ? agentState : 'idle'}
              className="w-full h-full object-contain"
            />
            {!isActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full backdrop-blur-xs">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/30 transform group-hover:scale-110 transition-transform">
                  <Mic className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-white mt-3 font-mono">Start Voice Chat</span>
              </div>
            )}
          </div>

          {/* Error Message if any */}
          {error && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs text-center max-w-md">
              <p className="font-bold">Connection Error</p>
              <p>{error}</p>
            </div>
          )}

          {/* Chat Transcript when open */}
          {isActive && isChatOpen && (
            <div className="w-full max-h-60 overflow-y-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-4 text-left">
              <AgentChatTranscript agentState={agentState} messages={messages} />
            </div>
          )}

          {!isActive ? (
            <div className="space-y-3 text-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSession();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-[#4561d1] hover:from-emerald-400 hover:to-indigo-500 text-slate-950 font-extrabold text-sm tracking-wide shadow-xl shadow-emerald-500/25 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <Mic className="w-5 h-5 text-slate-950" />
                <span>Talk to Clibo Live Now</span>
              </button>
              <p className="text-[11px] text-[#9baeb0]">
                Speak naturally in Afrikaans or English. Clibo responds instantly with voice &amp; spreadsheet sync.
              </p>
            </div>
          ) : (
            <div className="w-full space-y-4 pt-2 border-t border-slate-800">
              <StartAudioButton label="Enable Audio Output" className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-2.5" />
              <div className="flex items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl">
                <AgentControlBar
                  variant="livekit"
                  controls={{ leave: true, microphone: true, chat: true, camera: false, screenShare: false }}
                  isChatOpen={isChatOpen}
                  isConnected={session.isConnected}
                  onDisconnect={() => setIsActive(false)}
                  onIsChatOpenChange={setIsChatOpen}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const NativeVoiceHero: React.FC<NativeVoiceHeroProps> = ({ termsAccepted, onRequireTerms }) => {
  const session = useSession({ endpoint: '/api/token' });
  return (
    <AgentSessionProvider session={session}>
      <NativeVoiceHeroInner termsAccepted={termsAccepted} onRequireTerms={onRequireTerms} />
    </AgentSessionProvider>
  );
};
