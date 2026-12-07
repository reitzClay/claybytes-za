import * as THREE from 'three';
import { TIMELINE_MILESTONES, type TimelineMilestone } from '../data/timeline';
import { createClayBot, type ClayBotController } from './createClayBot';
import { buildUwcLibrary } from './chapters/uwcLibrary';
import { buildGoldenAcre23 } from './chapters/goldenAcre23';
import { buildSaEnterprise } from './chapters/saEnterprise';
import { buildFlightNL } from './chapters/flightNL';
import { buildWeirdHub } from './chapters/weirdHub';
import { buildNlEnterprise } from './chapters/nlEnterprise';
import { buildBootcampFinale } from './chapters/bootcampFinale';

export interface TelemetrySnapshot {
  progress: number;
  milestone: TimelineMilestone;
  speed: number;
}

export interface StorySceneOptions {
  onActiveMilestoneChange: (milestone: TimelineMilestone) => void;
  onTelemetry: (snap: TelemetrySnapshot) => void;
  onSelectInteractive: (type: 'book' | 'plaque' | 'bootcamp', id: string, data?: unknown) => void;
}

export interface ChapterBuildResult {
  group: THREE.Group;
  interactives: Array<{
    mesh: THREE.Object3D;
    type: 'book' | 'plaque' | 'bootcamp';
    id: string;
    data?: unknown;
  }>;
  update?: (elapsed: number, playerT: number) => void;
  dispose: () => void;
}

export class StoryScene {
  private container: HTMLElement;
  private options: StorySceneOptions;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private spline!: THREE.CatmullRomCurve3;

  private botController!: ClayBotController;
  private chapterBuilders: ChapterBuildResult[] = [];
  private interactiveMeshes: THREE.Object3D[] = [];
  private interactiveMap = new Map<
    THREE.Object3D,
    { type: 'book' | 'plaque' | 'bootcamp'; id: string; data?: unknown }
  >();

  private progress = 0; // 0.0 -> 1.0
  private targetProgress = 0;
  private activeMilestone: TimelineMilestone = TIMELINE_MILESTONES[0];

  private animFrameId: number | null = null;
  private clock = new THREE.Clock();
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();

  private uiBlocked = false;

  constructor(container: HTMLElement, options: StorySceneOptions) {
    this.container = container;
    this.options = options;

    this.initThree();
    this.initSpline();
    this.initChapters();
    this.initBot();
    this.initListeners();

    this.animate();
  }

  private initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040710);
    this.scene.fog = new THREE.FogExp2(0x040710, 0.005);

    const aspect = this.container.clientWidth / Math.max(1, this.container.clientHeight);
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 800);

    const isMobile = window.innerWidth < 768;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.container.appendChild(this.renderer.domElement);

    const ambLight = new THREE.AmbientLight(0xe0f2fe, 0.9);
    this.scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xffedd5, 2.0);
    dirLight.position.set(30, 60, 40);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
    dirLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
    this.scene.add(dirLight);
  }

  private initSpline() {
    // Generate CatmullRom points mapped from TIMELINE_MILESTONES z coordinates
    const points = TIMELINE_MILESTONES.map((m, idx) => {
      const x = Math.sin(idx * 0.7) * 3;
      const y = idx === 0 ? 2 : 2 + Math.sin(idx * 0.5) * 1.5;
      const z = m.z;
      return new THREE.Vector3(x, y, z);
    });
    // Add a landing point at the end horizon
    points.push(new THREE.Vector3(0, 3, TIMELINE_MILESTONES[TIMELINE_MILESTONES.length - 1].z - 60));

    this.spline = new THREE.CatmullRomCurve3(points);
  }

  private initChapters() {
    const builders = [
      buildUwcLibrary(this.scene),
      buildGoldenAcre23(this.scene),
      buildSaEnterprise(this.scene),
      buildFlightNL(this.scene),
      buildWeirdHub(this.scene),
      buildNlEnterprise(this.scene),
      buildBootcampFinale(this.scene),
    ];

    builders.forEach((b) => {
      this.chapterBuilders.push(b);
      b.interactives.forEach((item) => {
        this.interactiveMeshes.push(item.mesh);
        this.interactiveMap.set(item.mesh, {
          type: item.type,
          id: item.id,
          data: item.data,
        });
      });
    });
  }

  private initBot() {
    this.botController = createClayBot(this.scene);
  }

  private initListeners() {
    window.addEventListener('resize', this.onResize);
    this.container.addEventListener('wheel', this.onWheel, { passive: false });
    this.container.addEventListener('pointerdown', this.onPointerDown);
  }

  private onResize = () => {
    if (!this.container) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private onWheel = (e: WheelEvent) => {
    if (this.uiBlocked) return;
    e.preventDefault();
    const delta = e.deltaY * 0.0003;
    this.targetProgress = Math.max(0, Math.min(1, this.targetProgress + delta));
  };

  private onPointerDown = (e: PointerEvent) => {
    if (this.uiBlocked) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.interactiveMeshes, true);

    if (intersects.length > 0) {
      let hitObj: THREE.Object3D | null = intersects[0].object;
      while (hitObj && !this.interactiveMap.has(hitObj)) {
        hitObj = hitObj.parent;
      }
      if (hitObj) {
        const item = this.interactiveMap.get(hitObj);
        if (item) {
          this.options.onSelectInteractive(item.type, item.id, item.data);
        }
      }
    }
  };

  public setProgress(p: number) {
    this.targetProgress = Math.max(0, Math.min(1, p));
  }

  public jumpToMilestone(milestoneId: string) {
    const idx = TIMELINE_MILESTONES.findIndex((m) => m.id === milestoneId);
    if (idx !== -1) {
      const t = idx / (TIMELINE_MILESTONES.length - 1);
      this.setProgress(t);
    }
  }

  public setUiBlocked(blocked: boolean) {
    this.uiBlocked = blocked;
  }

  private animate = () => {
    this.animFrameId = requestAnimationFrame(this.animate);

    const elapsed = this.clock.getElapsedTime();

    this.progress = THREE.MathUtils.lerp(this.progress, this.targetProgress, 0.08);

    // Determine active milestone based on progress
    const milestoneIdx = Math.min(
      TIMELINE_MILESTONES.length - 1,
      Math.floor(this.progress * TIMELINE_MILESTONES.length)
    );
    const currentMilestone = TIMELINE_MILESTONES[milestoneIdx] || TIMELINE_MILESTONES[0];

    if (currentMilestone.id !== this.activeMilestone.id) {
      this.activeMilestone = currentMilestone;
      this.options.onActiveMilestoneChange(currentMilestone);
    }

    const botPoint = this.spline.getPointAt(this.progress);
    const tangent = this.spline.getTangentAt(this.progress);

    this.botController.group.position.copy(botPoint);
    botPoint.y += 1.2;

    const camOffset = new THREE.Vector3(0, 3.5, 9);
    camOffset.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), tangent)
    );
    this.camera.position.copy(botPoint).add(camOffset);
    this.camera.lookAt(botPoint.x, botPoint.y + 0.8, botPoint.z - 5);

    const speed = Math.abs(this.targetProgress - this.progress);
    const accentHex = currentMilestone?.accentHex || '#22d3ee';
    this.botController.update(
      elapsed,
      speed * 20,
      0,
      0,
      parseInt(accentHex.replace('#', '0x'), 16)
    );

    this.chapterBuilders.forEach((b) => b.update?.(elapsed, this.progress));

    this.options.onTelemetry({
      progress: this.progress,
      milestone: currentMilestone,
      speed,
    });

    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    if (this.animFrameId !== null) cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this.onResize);
    this.container.removeEventListener('wheel', this.onWheel);
    this.container.removeEventListener('pointerdown', this.onPointerDown);

    this.chapterBuilders.forEach((b) => b.dispose());
    this.botController.dispose();
    this.renderer.dispose();
  }
}
