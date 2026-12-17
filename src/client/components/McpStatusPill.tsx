import React from 'react';
import { Terminal, CheckCircle2, Clock, Zap, AlertCircle } from 'lucide-react';

export interface McpStatusPillProps {
  lastToolCall: {
    tool: string;
    status: 'idle' | 'executing' | 'success' | 'error';
    details?: string;
    timestamp?: string;
  } | null;
}

export const McpStatusPill: React.FC<McpStatusPillProps> = ({ lastToolCall }) => {
  if (!lastToolCall || lastToolCall.status === 'idle') {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-400">
        <Terminal className="w-3.5 h-3.5 text-slate-500" />
        <span>MCP Tooling: Standard Standby</span>
        <span className="w-2 h-2 rounded-full bg-slate-600" />
      </div>
    );
  }

  if (lastToolCall.status === 'executing') {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 shadow-md shadow-amber-950/20">
        <Zap className="w-3.5 h-3.5 text-amber-400 animate-spin" />
        <span>Executing: <strong className="text-white">{lastToolCall.tool}</strong></span>
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
      </div>
    );
  }

  if (lastToolCall.status === 'error') {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-300">
        <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
        <span>MCP Tool Failed: <strong className="text-white">{lastToolCall.tool}</strong></span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-xs font-mono text-emerald-300 shadow-lg shadow-emerald-950/30">
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
      <span>MCP Tool: <strong className="text-white font-semibold">{lastToolCall.tool}</strong> → Delivered ✓</span>
      {lastToolCall.timestamp && (
        <span className="text-[10px] text-slate-400 border-l border-emerald-500/30 pl-2">
          {lastToolCall.timestamp}
        </span>
      )}
    </div>
  );
};
