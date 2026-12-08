import { useEffect, useRef, useState } from 'react';
import {
  TIMELINE_MILESTONES,
  type TimelineMilestone,
} from './data/timeline';
import { RunwayScene, type TelemetrySnapshot } from './world/RunwayScene';
import { TopBar } from './components/TopBar';
import { TimelineScrubber } from './components/TimelineScrubber';
import { ZoneHudCard } from './components/ZoneHudCard';
import { CliboTerminal } from './components/CliboTerminal';
import { DetailDrawer } from './components/DetailDrawer';
import { ClassicViewModal } from './components/ClassicViewModal';
import { FlightControls } from './components/FlightControls';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function App() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<RunwayScene | null>(null);

  const [webglUnavailable] = useState(() => !checkWebGLSupport());
  const [classicOpen, setClassicOpen] = useState(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !checkWebGLSupport() || reducedMotion;
  });

  const [activeMilestone, setActiveMilestone] = useState<TimelineMilestone>(
    TIMELINE_MILESTONES[0]
  );
  const [atHorizon, setAtHorizon] = useState(false);
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>({
    z: 8,
    altitude: 4.2,
    speed: 0,
    progress: 0,
  });
  const [drawerMilestone, setDrawerMilestone] = useState<TimelineMilestone | null>(
    null
  );
  const [returnToClassicOnClose, setReturnToClassicOnClose] = useState(false);
  const [lastInspectedMilestoneId, setLastInspectedMilestoneId] = useState<string | null>(null);
  const [externalTermLog, setExternalTermLog] = useState<string | null>(null);

  const [controlsVisible, setControlsVisible] = useState(true);
  const [controlsFading, setControlsFading] = useState(false);

  useEffect(() => {
    if (webglUnavailable || !canvasHostRef.current) return;

    const scene = new RunwayScene(canvasHostRef.current, {
      onActiveMilestoneChange: (milestone, horizon) => {
        setActiveMilestone(milestone);
        setAtHorizon(horizon);
      },
      onTelemetry: (snap) => {
        setTelemetry(snap);
      },
      onBoostRing: () => {
        setExternalTermLog(
          `★ AERIAL BOOST RING CLEARED! [${new Date().toLocaleTimeString()}]`
        );
      },
    });
    sceneRef.current = scene;

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, [webglUnavailable]);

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

  useEffect(() => {
    sceneRef.current?.setUiBlocked(classicOpen || drawerMilestone !== null);
  }, [classicOpen, drawerMilestone]);

  const handleJumpToId = (id: string) => {
    sceneRef.current?.jumpToMilestone(id);
  };

  const handleJumpToBootcamp = () => {
    sceneRef.current?.jumpToMilestone('2026-dec-bootcamp');
  };

  const handleOpenDrawerById = (id: string) => {
    const found = TIMELINE_MILESTONES.find((m) => m.id === id);
    if (found) setDrawerMilestone(found);
  };

  const handleInspect = (milestone: TimelineMilestone) => {
    if (atHorizon) {
      const boot = TIMELINE_MILESTONES.find((m) => m.id === '2026-dec-bootcamp')!;
      setDrawerMilestone(boot);
    } else {
      setDrawerMilestone(milestone);
    }
  };

  const handleAdjustAltitude = (delta: number) => {
    sceneRef.current?.adjustAltitude(delta);
  };

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#040710]">
      {/* 3D Sky-Runway Canvas Container */}
      {!webglUnavailable && (
        <div
          ref={canvasHostRef}
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}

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

      {/* Top HUD */}
      <TopBar
        classicOpen={classicOpen}
        onJumpToBootcamp={handleJumpToBootcamp}
        onToggleClassic={setClassicOpen}
      />

      {/* Year Scrubber */}
      <TimelineScrubber
        activeMilestone={activeMilestone}
        atHorizon={atHorizon}
        progress={telemetry.progress}
        onSelectMilestone={handleJumpToId}
        onScrub={(p) => sceneRef.current?.setProgress(p)}
      />

      {/* Subtle Controls Hint Pill (Desktop) */}
      <div className="pointer-events-none fixed right-4 top-[76px] z-10 hidden rounded-lg border border-slate-400/20 bg-slate-950/75 px-3 py-1.5 font-mono text-[10.5px] text-slate-400 backdrop-blur-md xl:block">
        <strong className="text-slate-200">Scroll / W↑</strong> Fly Forward &bull;{' '}
        <strong className="text-slate-200">A/D</strong> Weave &bull;{' '}
        <strong className="text-slate-200">Space/C</strong> Altitude &bull;{' '}
        <strong className="text-slate-200">Drag</strong> Look
      </div>

      {/* Bottom-Left Proximity Era Card */}
      <ZoneHudCard
        milestone={activeMilestone}
        atHorizon={atHorizon}
        telemetry={telemetry}
        onInspect={handleInspect}
        onJumpToBootcamp={handleJumpToBootcamp}
      />

      {/* Bottom-Right Clibo Terminal (Floating Orb on Mobile) */}
      <CliboTerminal
        activeMilestone={activeMilestone}
        atHorizon={atHorizon}
        externalLog={externalTermLog}
        onJumpToId={handleJumpToId}
        onOpenDrawer={handleOpenDrawerById}
        onOpenClassic={() => setClassicOpen(true)}
      />

      {/* Flight Altitude Controls (Ascend / Descend) */}
      <FlightControls
        onAscend={() => handleAdjustAltitude(4)}
        onDescend={() => handleAdjustAltitude(-4)}
      />

      {/* Slide-Over Detail Drawer */}
      <DetailDrawer
        milestone={drawerMilestone}
        onClose={() => {
          setDrawerMilestone(null);
          setReturnToClassicOnClose(false);
        }}
        onBackToClassic={
          returnToClassicOnClose
            ? () => {
                setDrawerMilestone(null);
                setReturnToClassicOnClose(false);
                setClassicOpen(true);
              }
            : undefined
        }
      />

      {/* Classic 2D Timeline & CV Modal */}
      <ClassicViewModal
        open={classicOpen}
        webglUnavailable={webglUnavailable}
        initialMilestoneId={lastInspectedMilestoneId}
        onClose={() => setClassicOpen(false)}
        onInspectMilestone={(m) => {
          setLastInspectedMilestoneId(m.id);
          setClassicOpen(false);
          setReturnToClassicOnClose(true);
          setDrawerMilestone(m);
        }}
        onFlyToMilestone={handleJumpToId}
      />
    </main>
  );
}

export default App;
