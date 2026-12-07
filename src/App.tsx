import { useEffect, useRef, useState } from 'react';
import { RunwayScene } from './world/RunwayScene';

export function App() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<RunwayScene | null>(null);

  const [controlsVisible, setControlsVisible] = useState(true);
  const [controlsFading, setControlsFading] = useState(false);

  useEffect(() => {
    if (!canvasHostRef.current) return;

    const scene = new RunwayScene(canvasHostRef.current);
    sceneRef.current = scene;

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Auto fade controls bubble after 5.5 seconds
    const fadeTimer = setTimeout(() => {
      setControlsFading(true);
    }, 5500);

    const removeTimer = setTimeout(() => {
      setControlsVisible(false);
    }, 6600);

    const handleInteraction = () => {
      setControlsFading(true);
      setTimeout(() => setControlsVisible(false), 1000);
    };

    window.addEventListener('keydown', handleInteraction, { once: true });

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#040710]">
      {/* 3D Sky-Runway Canvas Container */}
      <div
        ref={canvasHostRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Intro Flight Controls Info Bubble (Auto-fades on load / keypress) */}
      {controlsVisible && (
        <div
          onClick={() => {
            setControlsFading(true);
            setTimeout(() => setControlsVisible(false), 1000);
          }}
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-30 max-w-md w-[92vw] cursor-pointer rounded-2xl border border-cyan-500/30 bg-slate-950/85 p-4 sm:p-5 text-slate-200 shadow-2xl backdrop-blur-xl transition-opacity duration-1000 ease-out ${
            controlsFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
              <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              FLIGHT & CAMERA CONTROLS
            </div>
            <span className="font-mono text-[10px] text-slate-400">Click or press any key</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                W A S D
              </kbd>
              <span className="text-[11px] text-slate-400">Fly & Weave</span>
            </div>

            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                Shift
              </kbd>
              <span className="text-[11px] text-slate-400">Speed Boost</span>
            </div>

            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                Space
              </kbd>
              <span className="text-[11px] text-slate-400">Ascend (Up)</span>
            </div>

            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                Ctrl / C
              </kbd>
              <span className="text-[11px] text-slate-400">Descend (Down)</span>
            </div>

            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                Drag
              </kbd>
              <span className="text-[11px] text-slate-400">360° Free Orbit</span>
            </div>

            <div className="flex items-center gap-1.5">
              <kbd className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">
                Shift + Wheel
              </kbd>
              <span className="text-[11px] text-slate-400">Zoom Distance</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
