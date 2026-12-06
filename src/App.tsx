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
  const [externalTermLog, setExternalTermLog] = useState<string | null>(null);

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

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#040710]">
      {/* 3D Sky-Runway Canvas Container */}
      {!webglUnavailable && (
        <div
          ref={canvasHostRef}
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        />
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

      {/* Slide-Over Detail Drawer */}
      <DetailDrawer
        milestone={drawerMilestone}
        onClose={() => setDrawerMilestone(null)}
      />

      {/* Classic 2D Timeline & CV Modal */}
      <ClassicViewModal
        open={classicOpen}
        webglUnavailable={webglUnavailable}
        onClose={() => setClassicOpen(false)}
        onInspectMilestone={(m) => {
          setClassicOpen(false);
          setDrawerMilestone(m);
        }}
        onFlyToMilestone={handleJumpToId}
      />
    </main>
  );
}

export default App;
