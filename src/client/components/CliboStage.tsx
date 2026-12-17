import React, { useState } from 'react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  useVoiceAssistant,
} from '@livekit/components-react';
import { PhoneCall, PhoneOff, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { AgentAudioVisualizerAura } from './agents-ui/AgentAudioVisualizerAura';
import { McpStatusPill, McpStatusPillProps } from './McpStatusPill';

// Minimal Assistant View containing ONLY the center Visual Aura & floating controls
const LiveKitAssistantView: React.FC<{ onEndCall: () => void }> = ({ onEndCall }) => {
  const { state, audioTrack } = useVoiceAssistant();

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-6 relative">
      <RoomAudioRenderer />

      {/* Top Floating Status Pill */}
      <div className="z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-xs font-mono text-emerald-400 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>{state ? state.toUpperCase() : 'LIVEKIT'}</span>
      </div>

      {/* Central Visual Aura */}
      <div className="my-auto flex flex-col items-center justify-center space-y-4">
        <AgentAudioVisualizerAura
          state={state}
          audioTrack={audioTrack}
          className="w-80 h-80 sm:w-96 sm:h-96"
        />
        <div className="text-xs font-mono text-emerald-400/80 tracking-widest uppercase font-medium">
          {state === 'speaking' && 'CLIBO SPEAKING'}
          {state === 'listening' && 'LISTENING...'}
          {state === 'thinking' && 'THINKING...'}
          {(!state || state === 'idle') && 'CLIBO READY'}
        </div>
      </div>

      {/* Bottom Floating Control Bar */}
      <div className="z-10 flex items-center gap-3">
        <VoiceAssistantControlBar controls={{ leave: false }} />
        <button
          onClick={onEndCall}
          className="p-3 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white transition-all shadow-lg shadow-rose-950/40"
          title="End Call"
        >
          <PhoneOff className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export const CliboStage: React.FC = () => {
  const [callState, setCallState] = useState<'idle' | 'connecting' | 'live'>('idle');
  const [connectionDetails, setConnectionDetails] = useState<{
    serverUrl: string;
    token: string;
  } | null>(null);
  const [lastToolCall, setLastToolCall] = useState<McpStatusPillProps['lastToolCall']>(null);

  const startCall = async () => {
    setCallState('connecting');

    try {
      const response = await fetch('/api/rtc-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: 'en' }),
      });

      const data = (await response.json()) as any;

      if (data.token && data.serverUrl) {
        setConnectionDetails({
          serverUrl: data.serverUrl,
          token: data.token,
        });
        setCallState('live');
      } else {
        setCallState('idle');
      }
    } catch (err) {
      console.error('Failed to connect to LiveKit session:', err);
      setCallState('idle');
    }
  };

  const endCall = () => {
    setCallState('idle');
    setConnectionDetails(null);
  };

  return (
    <div className="w-screen h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden select-none">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-cyan-500/5 to-transparent pointer-events-none blur-3xl" />

      {/* Idle / Initial State: Center Aura + Click to Start */}
      {callState === 'idle' && (
        <div
          onClick={startCall}
          className="cursor-pointer flex flex-col items-center justify-center space-y-6 group z-10"
        >
          <AgentAudioVisualizerAura state="idle" className="w-80 h-80 sm:w-96 sm:h-96 group-hover:scale-105 transition-transform duration-500" />
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 font-mono text-xs tracking-wider uppercase backdrop-blur-md shadow-2xl group-hover:border-emerald-400 transition-colors">
            <PhoneCall className="w-4 h-4 stroke-[2.5]" />
            <span>Tap to talk to Clibo</span>
          </div>
        </div>
      )}

      {/* Connecting State */}
      {callState === 'connecting' && (
        <div className="flex flex-col items-center justify-center space-y-6 z-10">
          <AgentAudioVisualizerAura state="connecting" className="w-80 h-80 sm:w-96 sm:h-96" />
          <div className="px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 font-mono text-xs tracking-wider uppercase backdrop-blur-md">
            Connecting...
          </div>
        </div>
      )}

      {/* Live LiveKit Voice Session */}
      {callState === 'live' && connectionDetails && (
        <LiveKitRoom
          serverUrl={connectionDetails.serverUrl}
          token={connectionDetails.token}
          connect={true}
          audio={true}
          video={false}
          onDisconnected={endCall}
          className="w-full h-full"
        >
          <LiveKitAssistantView onEndCall={endCall} />
        </LiveKitRoom>
      )}

      {/* Subtle Bottom Right Telemetry Indicator (Optional) */}
      {lastToolCall && (
        <div className="absolute bottom-4 right-4 z-20">
          <McpStatusPill lastToolCall={lastToolCall} />
        </div>
      )}
    </div>
  );
};
