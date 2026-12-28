import React, { useState, useEffect, useRef } from 'react';
import { useSession, useAgent, useSessionMessages, useSessionContext } from '@livekit/components-react';
import { AgentSessionProvider } from '@/components/agents-ui/agent-session-provider';
import { AgentAudioVisualizerAura } from '@/components/agents-ui/agent-audio-visualizer-aura';
import { AgentAudioVisualizerBar } from '@/components/agents-ui/agent-audio-visualizer-bar';
import { AgentAudioVisualizerWave } from '@/components/agents-ui/agent-audio-visualizer-wave';
import { AgentAudioVisualizerRadial } from '@/components/agents-ui/agent-audio-visualizer-radial';
import { AgentAudioVisualizerGrid } from '@/components/agents-ui/agent-audio-visualizer-grid';
import { AgentControlBar } from '@/components/agents-ui/agent-control-bar';
import { StartAudioButton } from '@/components/agents-ui/start-audio-button';
import { AgentChatTranscript } from '@/components/agents-ui/agent-chat-transcript';
import { TokenSource } from 'livekit-client';
import { Mic, Lock, ShieldAlert, RefreshCw, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export type VisualizerStyle = 'aura' | 'wave' | 'bar' | 'radial' | 'grid';

interface VoiceHeroProps {
  termsAccepted: boolean;
  onRequireTerms: () => void;
}

function VoiceHeroInner({ termsAccepted, onRequireTerms }: VoiceHeroProps) {
  const session = useSessionContext();
  const [isActive, setIsActive] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [visualizerStyle, setVisualizerStyle] = useState<VisualizerStyle>('aura');
  const [error, setError] = useState<string | null>(null);

  const { state: agentState } = useAgent();
  const { messages } = useSessionMessages(session);

  const sessionRef = useRef(session);
  sessionRef.current = session;
  const startLockRef = useRef(false);

  const activateSession = () => {
    if (startLockRef.current || isActive || sessionRef.current.isConnected) return;
    startLockRef.current = true;
    setError(null);
    setIsActive(true);
  };

  // Manage LiveKit session lifecycle
  useEffect(() => {
    if (!isActive) {
      startLockRef.current = false;
      return;
    }

    let cancelled = false;
    setError(null);

    sessionRef.current
      .start()
      .catch((err) => {
        if (cancelled) return;
        console.error('[Clibo Voice] Session start failed:', err);
        setError(err instanceof Error ? err.message : String(err));
        setIsActive(false);
      })
      .finally(() => {
        startLockRef.current = false;
      });

    return () => {
      cancelled = true;
      startLockRef.current = false;
      void sessionRef.current.end();
    };
  }, [isActive]);

  const hasConnectedRef = useRef(false);

  // Track when session successfully connects
  useEffect(() => {
    if (!isActive) {
      hasConnectedRef.current = false;
      return;
    }
    if (session.connectionState === 'connected') {
      hasConnectedRef.current = true;
    }
  }, [isActive, session.connectionState]);

  // Automatically close / reset when LiveKit session connectionState becomes 'disconnected' after a successful connection
  useEffect(() => {
    if (isActive && hasConnectedRef.current && session.connectionState === 'disconnected') {
      handleDisconnect();
    }
  }, [isActive, session.connectionState]);

  // Free the LiveKit room & Gemini concurrency slot immediately on tab close/refresh
  useEffect(() => {
    const handlePageExit = () => {
      void sessionRef.current.end();
    };
    window.addEventListener('beforeunload', handlePageExit);
    window.addEventListener('pagehide', handlePageExit);
    return () => {
      window.removeEventListener('beforeunload', handlePageExit);
      window.removeEventListener('pagehide', handlePageExit);
    };
  }, []);

  // Listen for global custom event 'clibo_trigger_voice'
  useEffect(() => {
    const handleTrigger = () => {
      if (!termsAccepted) {
        onRequireTerms();
        return;
      }
      activateSession();
    };
    window.addEventListener('clibo_trigger_voice', handleTrigger);
    return () => window.removeEventListener('clibo_trigger_voice', handleTrigger);
  }, [termsAccepted, onRequireTerms, isActive]);

  const handleVisualizerTap = () => {
    if (!termsAccepted) {
      onRequireTerms();
      return;
    }
    activateSession();
  };

  const handleDisconnect = () => {
    startLockRef.current = false;
    setIsActive(false);
    setIsChatOpen(false);
    setError(null);
  };

  // Helper renderer for active visualizer component
  const renderVisualizer = () => {
    const stateToUse = isActive ? agentState : 'idle';
    const containerClasses = 'w-full h-full object-contain max-h-[300px]';

    switch (visualizerStyle) {
      case 'wave':
        return <AgentAudioVisualizerWave state={stateToUse} className={containerClasses} />;
      case 'bar':
        return <AgentAudioVisualizerBar state={stateToUse} barCount={12} className={containerClasses} />;
      case 'radial':
        return <AgentAudioVisualizerRadial state={stateToUse} barCount={24} radius={80} className={containerClasses} />;
      case 'grid':
        return <AgentAudioVisualizerGrid state={stateToUse} rowCount={8} columnCount={8} className={containerClasses} />;
      case 'aura':
      default:
        return (
          <AgentAudioVisualizerAura
            size="x2"
            color="#11D5F9"
            colorShift={0.3}
            state={stateToUse}
            className={containerClasses}
          />
        );
    }
  };

  return (
    <div className="max-w-xl mx-auto relative z-20">
      {/* Floating Minimalist Center Card */}
      <div
        className={cn(
          'relative rounded-3xl overflow-hidden border-2 transition-all duration-300 shadow-2xl bg-[#0b1120]/90 p-6 sm:p-8 backdrop-blur-2xl flex flex-col items-center space-y-5',
          !termsAccepted
            ? 'border-amber-500/40 bg-slate-950/95'
            : isActive
            ? 'border-emerald-400 shadow-emerald-500/20'
            : 'border-emerald-500/40 hover:border-emerald-400 cursor-pointer hover:scale-[1.01]'
        )}
      >
        {/* Ambient background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-[#4561d1]/10 to-transparent pointer-events-none" />

        {/* Top Bar: Status Badge & Visualizer Switcher Selector */}
        <div className="relative z-10 w-full flex items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-emerald-300">
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                isActive ? 'bg-emerald-400 animate-ping' : 'bg-emerald-400 animate-pulse'
              )}
            />
            <span>
              {isActive
                ? `Clibo • ${agentState.toUpperCase()}`
                : !termsAccepted
                ? 'Clibo AI • Locked'
                : 'Clibo Voice AI'}
            </span>
          </div>

          {/* Visualizer Picker Selector */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-[10px] font-mono">
            <Layers className="w-3.5 h-3.5 text-slate-400 ml-1 mr-0.5" />
            {(['aura', 'wave', 'bar', 'radial'] as VisualizerStyle[]).map((style) => (
              <button
                key={style}
                onClick={(e) => {
                  e.stopPropagation();
                  setVisualizerStyle(style);
                }}
                className={cn(
                  'px-2.5 py-1 rounded-lg capitalize transition-colors cursor-pointer',
                  visualizerStyle === style
                    ? 'bg-emerald-400 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                )}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Audio Output Prompt if active */}
        {isActive && (
          <div className="relative z-10 w-full">
            <StartAudioButton
              label="Click to Enable Audio Output"
              className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-extrabold text-xs transition-colors shadow-md"
            />
          </div>
        )}

        {/* Interactive Visualizer Centerpiece Area (Direct Tap to Start) */}
        <div
          onClick={handleVisualizerTap}
          className="relative z-10 w-full max-w-[280px] aspect-square flex flex-col items-center justify-center cursor-pointer group"
        >
          {renderVisualizer()}

          {/* Overlay when Offline */}
          {!isActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-full backdrop-blur-xs">
              {!termsAccepted ? (
                <div className="flex flex-col items-center space-y-2 text-amber-300">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <Lock className="w-7 h-7 text-amber-400" />
                  </div>
                  <span className="text-xs font-bold font-mono">Accept T&amp;Cs First</span>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2 text-white">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/40 transform group-hover:scale-110 transition-transform">
                    <Mic className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold font-mono">Tap to Speak</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Connection Error Message */}
        {error && (
          <div className="relative z-10 p-3.5 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs text-center max-w-md space-y-2 animate-in fade-in">
            <p className="font-bold">Connection Error</p>
            <p className="text-[11px] text-red-300/90 leading-relaxed">{error}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleVisualizerTap();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-900/60 hover:bg-red-800 text-white font-mono text-xs transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Live Chat Transcript Drawer */}
        {/* {isActive && isChatOpen && (
          <div className="relative z-10 w-full max-h-56 overflow-y-auto rounded-2xl bg-slate-900/95 border border-slate-800 p-3 text-left shadow-inner animate-in fade-in slide-in-from-top-2">
            <AgentChatTranscript agentState={agentState} messages={messages} />
          </div>
        )} */}

        {/* Bottom Bar: Action Buttons / Locked State Banner */}
        <div className="relative z-10 w-full">
          {!termsAccepted ? (
            /* Locked T&Cs Card Banner */
            <button
              onClick={onRequireTerms}
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 text-amber-300 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
                  <ShieldAlert className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Accept T&amp;Cs to Unlock Voice AI</div>
                  <div className="text-[10px] text-amber-300/80 mt-0.5">Click to accept POPIA &amp; usage terms</div>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs font-mono">
                Unlock
              </span>
            </button>
          ) : !isActive ? (
            /* Unlocked Tap-to-Talk Action Button */
            <button
              onClick={handleVisualizerTap}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-sm tracking-wide shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Mic className="w-5 h-5 text-slate-950" />
              <span>Talk to Clibo Live Now</span>
            </button>
          ) : (
            /* Active Live Controls Bar */
            <div className="w-full flex items-center justify-between px-4 bg-slate-900/90 border border-slate-800 py-2.5 rounded-2xl">
              <AgentControlBar
                variant="livekit"
                controls={{ leave: true, microphone: true, chat: false, camera: false, screenShare: false }}
                isChatOpen={isChatOpen}
                isConnected={session.isConnected}
                onDisconnect={handleDisconnect}
                onIsChatOpenChange={setIsChatOpen}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const VoiceHero: React.FC<VoiceHeroProps> = ({ termsAccepted, onRequireTerms }) => {
  const tokenSource = React.useMemo(
    () => TokenSource.endpoint('/api/connection-details'),
    []
  );

  const session = useSession(tokenSource, {
    agentConnectTimeoutMilliseconds: 20000,
  });

  return (
    <AgentSessionProvider session={session}>
      <VoiceHeroInner termsAccepted={termsAccepted} onRequireTerms={onRequireTerms} />
    </AgentSessionProvider>
  );
};
