import { useEffect, useRef, useState } from 'react';
import { RunwayScene } from './world/RunwayScene';

export function App() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<RunwayScene | null>(null);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (!canvasHostRef.current) return;

    const scene = new RunwayScene(canvasHostRef.current, {
      onThemeChange: (mode) => setThemeMode(mode),
    });
    sceneRef.current = scene;

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  const handleToggleTheme = () => {
    if (sceneRef.current) {
      const next = sceneRef.current.toggleTheme();
      setThemeMode(next);
    }
  };

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#040710]">
      {/* 3D Sky-Runway Canvas Container */}
      <div
        ref={canvasHostRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating Theme Toggle Switch */}
      <button
        onClick={handleToggleTheme}
        className="fixed top-4 right-4 z-20 flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 font-mono text-xs font-semibold text-slate-200 backdrop-blur-md hover:bg-slate-800 active:scale-95 transition-all shadow-xl cursor-pointer"
        title="Toggle Light / Cyberpunk Theme (Press T)"
      >
        <span>{themeMode === 'light' ? '☀️ Bright Mode' : '🌙 Cyberpunk Mode'}</span>
        <span className="text-[10px] opacity-60">(Press T)</span>
      </button>
    </main>
  );
}

export default App;
