import React, { useEffect, useRef } from 'react';
import { type LocalAudioTrack, type RemoteAudioTrack } from 'livekit-client';
import { type AgentState, type TrackReferenceOrPlaceholder } from '@livekit/components-react';
import { useAgentAudioVisualizerAura } from '../../hooks/agents-ui/use-agent-audio-visualizer-aura';
import { AgentMotionPreference } from '../../hooks/agents-ui/use-agent-motion';

export interface AgentAudioVisualizerAuraProps {
  state?: AgentState;
  audioTrack?: LocalAudioTrack | RemoteAudioTrack | TrackReferenceOrPlaceholder;
  volume?: number;
  motionPreference?: AgentMotionPreference;
  className?: string;
}

export const AgentAudioVisualizerAura: React.FC<AgentAudioVisualizerAuraProps> = ({
  state = 'idle',
  audioTrack,
  volume,
  motionPreference = 'auto',
  className = 'w-64 h-64',
}) => {
  const { speed, scale, amplitude, frequency, brightness } = useAgentAudioVisualizerAura(
    state,
    audioTrack,
    volume,
    motionPreference
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += (speed / 1000) * frequency;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Base radius calculation driven by scale
      const baseRadius = Math.min(centerX, centerY) * Math.max(0.2, scale * 2.2);

      // Radial Glowing Aura Shaders
      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        baseRadius * 0.1,
        centerX,
        centerY,
        baseRadius * (1.4 + Math.sin(time) * 0.2 * amplitude)
      );

      // Color Theme according to State
      if (state === 'speaking') {
        gradient.addColorStop(0, `rgba(52, 211, 153, ${Math.min(1, brightness * 0.9)})`);
        gradient.addColorStop(0.5, `rgba(6, 182, 212, ${Math.min(1, brightness * 0.6)})`);
        gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
      } else if (state === 'thinking' || state === 'connecting') {
        gradient.addColorStop(0, `rgba(251, 191, 36, ${Math.min(1, brightness * 0.9)})`);
        gradient.addColorStop(0.5, `rgba(245, 158, 11, ${Math.min(1, brightness * 0.5)})`);
        gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
      } else if (state === 'listening') {
        gradient.addColorStop(0, `rgba(56, 189, 248, ${Math.min(1, brightness * 0.8)})`);
        gradient.addColorStop(0.5, `rgba(99, 102, 241, ${Math.min(1, brightness * 0.5)})`);
        gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
      } else {
        gradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
        gradient.addColorStop(0.6, 'rgba(6, 182, 212, 0.2)');
        gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
      }

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Inner Organic Morphing Ring
      ctx.beginPath();
      const points = 64;
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const distortion =
          Math.sin(angle * 4 + time * 3) * 8 * amplitude +
          Math.cos(angle * 7 - time * 2) * 5 * amplitude;
        const r = baseRadius + distortion;
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.9, brightness * 0.5)})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [state, speed, scale, amplitude, frequency, brightness]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        width={320}
        height={320}
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
};
