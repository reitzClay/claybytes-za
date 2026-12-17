import React, { useState } from 'react';
import { AgentAudioVisualizerAura } from './agents-ui/AgentAudioVisualizerAura';
import { AgentAudioVisualizerBar } from './agents-ui/agent-audio-visualizer-bar';
import { AgentAudioVisualizerGrid } from './agents-ui/agent-audio-visualizer-grid';
import { AgentAudioVisualizerRadial } from './agents-ui/agent-audio-visualizer-radial';
import { AgentAudioVisualizerWave } from './agents-ui/agent-audio-visualizer-wave';
import { AgentChatTranscript } from './agents-ui/agent-chat-transcript';
import { AgentControlBar } from './agents-ui/agent-control-bar';
import { AgentChatIndicator } from './agents-ui/agent-chat-indicator';
import { Button } from './ui/button';

export const ComponentShowcase: React.FC<{ onBackToApp: () => void }> = ({ onBackToApp }) => {
  const [demoState, setDemoState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('speaking');
  const [selectedComponent, setSelectedComponent] = useState<string>('aura');

  const sampleMessages = [
    { id: '1', message: 'Hello! Thanks for calling ClayBytes in Ceres. I am Clibo, your AI receptionist.' },
    { id: '2', message: 'Can you check the temperature of Room 4 cold storage?' },
    { id: '3', message: 'Room 4 is currently at 0.5 degrees Celsius with relative humidity at 94.2%.' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 lg:p-12 space-y-8 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            LiveKit Agents UI — Component Showcase
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Production-grade UI components for Clibo AI. Pick, choose, and preview components for your website.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono">
            <span>State:</span>
            <select
              value={demoState}
              onChange={(e: any) => setDemoState(e.target.value)}
              className="bg-slate-950 text-emerald-400 border border-slate-700 rounded px-2 py-1 focus:outline-none"
            >
              <option value="idle">idle</option>
              <option value="listening">listening</option>
              <option value="thinking">thinking</option>
              <option value="speaking">speaking</option>
            </select>
          </div>

          <Button onClick={onBackToApp} variant="outline" className="bg-slate-900 border-slate-700 text-white text-xs">
            ← Back to Live Stage
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Selector */}
        <div className="lg:col-span-3 space-y-2">
          <div className="text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">Visualizers</div>
          {[
            { id: 'aura', name: 'Visual Aura (Shader)' },
            { id: 'bar', name: 'Bar Visualizer' },
            { id: 'grid', name: 'Grid Visualizer' },
            { id: 'radial', name: 'Radial Visualizer' },
            { id: 'wave', name: 'Wave Visualizer' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedComponent(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
                selectedComponent === item.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:bg-slate-900'
              }`}
            >
              {item.name}
            </button>
          ))}

          <div className="text-xs font-mono text-slate-400 mt-6 mb-2 uppercase tracking-wider">Controls &amp; Chat</div>
          {[
            { id: 'transcript', name: 'Agent Chat Transcript' },
            { id: 'controlbar', name: 'Agent Control Bar' },
            { id: 'indicator', name: 'Thinking Indicator' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedComponent(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
                selectedComponent === item.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:bg-slate-900'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Component Preview Stage */}
        <div className="lg:col-span-9 glass-panel p-8 rounded-3xl border border-slate-800 min-h-[480px] flex flex-col items-center justify-center relative bg-slate-950/80">
          <div className="absolute top-4 left-6 text-xs font-mono text-slate-500">
            Previewing: <span className="text-emerald-400 font-bold">{selectedComponent}</span> (State: {demoState})
          </div>

          <div className="w-full flex items-center justify-center my-auto py-12">
            {selectedComponent === 'aura' && (
              <AgentAudioVisualizerAura state={demoState} className="w-80 h-80 sm:w-96 sm:h-96" />
            )}

            {selectedComponent === 'bar' && (
              <div className="w-full max-w-md h-32 flex items-center justify-center">
                <AgentAudioVisualizerBar state={demoState} />
              </div>
            )}

            {selectedComponent === 'grid' && (
              <div className="w-full max-w-md h-48 flex items-center justify-center">
                <AgentAudioVisualizerGrid state={demoState} />
              </div>
            )}

            {selectedComponent === 'radial' && (
              <div className="w-full max-w-md h-48 flex items-center justify-center">
                <AgentAudioVisualizerRadial state={demoState} />
              </div>
            )}

            {selectedComponent === 'wave' && (
              <div className="w-full max-w-md h-48 flex items-center justify-center">
                <AgentAudioVisualizerWave state={demoState} />
              </div>
            )}

            {selectedComponent === 'transcript' && (
              <div className="w-full max-w-lg h-80 border border-slate-800 rounded-2xl bg-slate-900 overflow-hidden">
                <AgentChatTranscript agentState={demoState} messages={sampleMessages as any} />
              </div>
            )}

            {selectedComponent === 'controlbar' && (
              <div className="w-full max-w-md flex justify-center p-6 bg-slate-900 rounded-2xl border border-slate-800">
                <AgentControlBar />
              </div>
            )}

            {selectedComponent === 'indicator' && (
              <div className="flex items-center gap-3 p-6 bg-slate-900 rounded-2xl border border-slate-800">
                <AgentChatIndicator size="lg" />
                <span className="text-sm font-mono text-slate-300">Clibo is processing request...</span>
              </div>
            )}
          </div>

          <div className="absolute bottom-4 right-6 text-[11px] font-mono text-slate-500">
            LiveKit Agents UI Component Library • `@livekit/components-react`
          </div>
        </div>
      </div>
    </div>
  );
};
