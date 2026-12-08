import * as THREE from 'three';
import { Timer } from 'three/addons/misc/Timer.js';
import {
  HORIZON_GATE_Z,
  TIMELINE_MILESTONES,
  type TimelineMilestone,
} from '../data/timeline';
import { createClayBot } from './createClayBot';
import {
  type AnimatedMilestoneRefs,
} from './createMilestone';

export interface TelemetrySnapshot {
  z: number;
  altitude: number;
  speed: number;
  progress: number; // 0..1 from 2012 spawn to 2027 horizon
}

export interface RunwayCallbacks {
  onActiveMilestoneChange: (milestone: TimelineMilestone, atHorizon: boolean) => void;
  onTelemetry: (telemetry: TelemetrySnapshot) => void;
  onBoostRing: () => void;
  onThemeChange: (mode: 'light' | 'dark') => void;
}

export class RunwayScene {
  private container: HTMLElement;
  private callbacks?: Partial<RunwayCallbacks>;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private starsPoints?: THREE.Points;
  private domeMat?: THREE.ShaderMaterial;
  private hemiLight: THREE.HemisphereLight;
  private sunLight: THREE.DirectionalLight;
  private themeMode: 'light' | 'dark' = 'light';
  private timer: Timer;
  private rafId = 0;

  private botController: ReturnType<typeof createClayBot>;
  private milestoneRefs: AnimatedMilestoneRefs;
  private clouds: Array<{ mesh: THREE.Mesh; speed: number }> = [];
  private disposables: Array<{ dispose: () => void }> = [];

  // Flight coordinates along linear -Z Sky-Runway
  private readonly startZ = 8;
  private readonly minZ = HORIZON_GATE_Z + 10;
  private targetZ = 8;
  private currentZ = 8;
  private targetX = 0;
  private currentX = 0;
  private targetY = 4.2;
  private currentY = 4.2;

  private camDist = 11.5;
  private targetCamDist = 11.5;
  private camYawOffset = 0;
  private camPitchOffset = 0.25;
  private isDragging = false;
  private prevPointer = { x: 0, y: 0 };
  private touchStartY: number | null = null;
  private keys: Record<string, boolean> = {};
  private uiBlocked = false;

  private activeMilestoneId = TIMELINE_MILESTONES[0].id;
  private activeAtHorizon = false;
  private prevBotZ = 8;

  constructor(container: HTMLElement, callbacks?: Partial<RunwayCallbacks>) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1324);
    this.scene.fog = new THREE.FogExp2(0x0b1324, 0.0038);

    this.camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      650
    );

    const isMobile = window.innerWidth < 768;
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.85;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.95);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfffaed, 2.6);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 220;
    const d = 55;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.buildSky();
    this.buildRunwayDeck();
    this.buildInstancedSkylineAndPosts();
    this.buildClouds();

    this.milestoneRefs = {
      satellites: [],
      horizonPylons: [],
      billboards: [],
      dispose: () => {},
    };

    this.botController = createClayBot(this.scene);
    this.setTheme('light');

    this.timer = new Timer();
    this.timer.connect(document);

    this.bindEvents();
    this.animate();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildRunwayDeck(): void {
    const totalLength = Math.abs(HORIZON_GATE_Z - 24) + 32;
    const centerZ = (24 + HORIZON_GATE_Z - 32) / 2;

    const deckGeo = this.track(new THREE.BoxGeometry(15.6, 1.4, totalLength));
    const deckMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x0b1324,
        roughness: 0.65,
        metalness: 0.35,
      })
    );
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.set(0, -0.72, centerZ);
    deck.receiveShadow = true;
    this.scene.add(deck);

    // Glowing Side Rails
    const railGeo = this.track(new THREE.BoxGeometry(0.24, 0.24, totalLength));
    const railMat = this.track(
      new THREE.MeshBasicMaterial({ color: 0x08d9d6, toneMapped: false })
    );
    [-7.65, 7.65].forEach((rx) => {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(rx, 0.08, centerZ);
      this.scene.add(rail);
    });

    // Instanced Center Runway Dashes
    const dashCount = Math.floor(totalLength / 6);
    const dashGeo = this.track(new THREE.BoxGeometry(0.28, 0.05, 2.6));
    const dashMat = this.track(
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.65,
        toneMapped: false,
      })
    );
    const dashes = new THREE.InstancedMesh(dashGeo, dashMat, dashCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < dashCount; i++) {
      dummy.position.set(0, 0.03, 16 - i * 6);
      dummy.updateMatrix();
      dashes.setMatrixAt(i, dummy.matrix);
    }
    dashes.instanceMatrix.needsUpdate = true;
    this.scene.add(dashes);
  }

  private buildInstancedSkylineAndPosts(): void {
    const startZ = 18;
    const endZ = HORIZON_GATE_Z - 20;
    const postSpacing = 16;
    const pairs = Math.floor((startZ - endZ) / postSpacing);

    // Instanced Avenue Light Posts
    const postGeo = this.track(new THREE.BoxGeometry(0.22, 4.2, 0.22));
    const postMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        emissive: 0x08d9d6,
        emissiveIntensity: 0.85,
      })
    );
    const posts = new THREE.InstancedMesh(postGeo, postMat, pairs * 2);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let i = 0; i < pairs; i++) {
      const z = startZ - i * postSpacing;
      [-7.9, 7.9].forEach((x) => {
        dummy.position.set(x, 2.1, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        posts.setMatrixAt(idx++, dummy.matrix);
      });
    }
    posts.instanceMatrix.needsUpdate = true;
    this.scene.add(posts);

    // Instanced Distant Skyline Architectural Framing (0x08d9d6 / 0xff2e63 accents)
    const skyBoxGeo = this.track(new THREE.BoxGeometry(1, 1, 1));
    const skyBoxMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.45,
        metalness: 0.55,
      })
    );
    const bgCount = 64;
    const skyline = new THREE.InstancedMesh(skyBoxGeo, skyBoxMat, bgCount);
    const colorCyan = new THREE.Color(0x13293d);
    const colorRose = new THREE.Color(0x28172b);
    for (let i = 0; i < bgCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (38 + (i % 5) * 11 + Math.random() * 6);
      const z = 25 - (i / bgCount) * (Math.abs(HORIZON_GATE_Z) + 60);
      const h = 10 + ((i * 17) % 34);
      const w = 5 + (i % 4) * 2.5;
      dummy.position.set(x, h / 2 - 8, z);
      dummy.scale.set(w, h, w);
      dummy.updateMatrix();
      skyline.setMatrixAt(i, dummy.matrix);
      skyline.setColorAt(i, i % 3 === 0 ? colorRose : colorCyan);
    }
    skyline.instanceMatrix.needsUpdate = true;
    if (skyline.instanceColor) skyline.instanceColor.needsUpdate = true;
    this.scene.add(skyline);
  }

  private buildSky(): void {
    // Dynamic Sky Dome (Supports Light & Cyberpunk Dark Mode)
    const domeGeo = this.track(new THREE.SphereGeometry(500, 48, 24));
    this.domeMat = this.track(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        toneMapped: false,
        uniforms: {
          topColor: { value: new THREE.Color(0x38bdf8) },
          horizonColor: { value: new THREE.Color(0xe0f2fe) },
          bottomColor: { value: new THREE.Color(0x0b1324) },
        },
        vertexShader: `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPos.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          varying vec3 vWorldPosition;
          uniform vec3 topColor;
          uniform vec3 horizonColor;
          uniform vec3 bottomColor;

          void main() {
            float h = normalize(vWorldPosition).y;
            vec3 col;
            if (h > 0.0) {
              float factor = pow(h, 0.42);
              col = mix(horizonColor, topColor, factor);
            } else {
              float factor = pow(-h, 0.5);
              col = mix(horizonColor, bottomColor, factor);
            }
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    const dome = new THREE.Mesh(domeGeo, this.domeMat);
    this.scene.add(dome);

    // Starfield Points
    const starCount = 1600;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xc084fc),
      new THREE.Color(0xf472b6),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < starCount; i++) {
      const radius = 300 + Math.random() * 180;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.95);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) + 10;
      const z = radius * Math.sin(phi) * Math.sin(theta);

      starPositions[i * 3] = x;
      starPositions[i * 3 + 1] = y;
      starPositions[i * 3 + 2] = z;

      const col = palette[Math.floor(Math.random() * palette.length)];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    const starGeo = this.track(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = this.track(
      new THREE.PointsMaterial({
        size: 2.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        toneMapped: false,
      })
    );

    this.starsPoints = new THREE.Points(starGeo, starMat);
    this.starsPoints.visible = false;
    this.scene.add(this.starsPoints);
  }

  public setTheme(mode: 'light' | 'dark'): void {
    this.themeMode = mode;
    if (!this.domeMat) return;

    if (mode === 'light') {
      this.scene.background = new THREE.Color(0x0b1324);
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.color.setHex(0x0b1324);
      }
      this.domeMat.uniforms.topColor.value.setHex(0x38bdf8);
      this.domeMat.uniforms.horizonColor.value.setHex(0xe0f2fe);
      this.domeMat.uniforms.bottomColor.value.setHex(0x0b1324);

      if (this.starsPoints) this.starsPoints.visible = false;
      this.hemiLight.color.setHex(0xe0f2fe);
      this.hemiLight.groundColor.setHex(0x0f172a);
      this.hemiLight.intensity = 0.95;

      this.sunLight.color.setHex(0xfffaed);
      this.sunLight.intensity = 2.6;
    } else {
      this.scene.background = new THREE.Color(0x02040d);
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.color.setHex(0x02040d);
      }
      this.domeMat.uniforms.topColor.value.setHex(0x02040d);
      this.domeMat.uniforms.horizonColor.value.setHex(0x0891b2);
      this.domeMat.uniforms.bottomColor.value.setHex(0x020308);

      if (this.starsPoints) this.starsPoints.visible = true;
      this.hemiLight.color.setHex(0x38bdf8);
      this.hemiLight.groundColor.setHex(0x0f172a);
      this.hemiLight.intensity = 0.75;

      this.sunLight.color.setHex(0x38bdf8);
      this.sunLight.intensity = 2.2;
    }
  }

  public toggleTheme(): 'light' | 'dark' {
    const next = this.themeMode === 'light' ? 'dark' : 'light';
    this.setTheme(next);
    return next;
  }

  public getTheme(): 'light' | 'dark' {
    return this.themeMode;
  }

  private buildClouds(): void {
    const cloudGeo = this.track(new THREE.BoxGeometry(1, 1, 1));
    const cloudMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.35,
        roughness: 0.9,
      })
    );
    for (let i = 0; i < 20; i++) {
      const mesh = new THREE.Mesh(cloudGeo, cloudMat);
      mesh.scale.set(8 + Math.random() * 10, 1.8, 5 + Math.random() * 6);
      mesh.position.set(
        (Math.random() - 0.5) * 160,
        -6 - Math.random() * 12,
        20 - Math.random() * (Math.abs(HORIZON_GATE_Z) + 80)
      );
      this.scene.add(mesh);
      this.clouds.push({ mesh, speed: 0.5 + Math.random() * 0.7 });
    }
  }

  private updateSunAtmosphere(): void {
    // Anchor directional moonlight relative to ClayBot
    this.sunLight.position.set(0, 50, this.currentZ + 30);
    this.sunLight.target.position.set(0, 0, this.currentZ - 12);
    this.sunLight.target.updateMatrixWorld();
  }

  public setUiBlocked(blocked: boolean): void {
    this.uiBlocked = blocked;
  }

  public adjustAltitude(delta: number): void {
    if (this.uiBlocked) return;
    this.targetY = THREE.MathUtils.clamp(this.targetY + delta, 3.0, 38.0);
  }

  public jumpToMilestone(id: string): void {
    if (id === 'horizon-2027') {
      this.targetZ = HORIZON_GATE_Z + 18;
      this.targetY = 6.2;
      this.targetX = 0;
      return;
    }
    const found = TIMELINE_MILESTONES.find((m) => m.id === id);
    if (!found) return;
    this.targetZ = Math.min(this.startZ, found.z + 14);
    this.targetX = 0;
    this.targetY = found.structureType === 'corporate' ? 14 : 5.2;
  }

  public setProgress(progress01: number): void {
    const clamped = THREE.MathUtils.clamp(progress01, 0, 1);
    this.targetZ = THREE.MathUtils.lerp(this.startZ, this.minZ, clamped);
  }

  private onWheel = (e: WheelEvent): void => {
    if (this.uiBlocked) return;
    const target = e.target as HTMLElement | null;
    if (target && target !== this.renderer.domElement) return;
    e.preventDefault();

    if (e.shiftKey) {
      // Shift + Scroll zooms camera distance in/out
      this.targetCamDist = THREE.MathUtils.clamp(
        this.targetCamDist + e.deltaY * 0.02,
        3.5,
        35.0
      );
    } else {
      // Standard Scroll flies forward/backward down -Z runway
      this.targetZ = THREE.MathUtils.clamp(
        this.targetZ - e.deltaY * 0.055,
        this.minZ,
        this.startZ
      );
    }
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.uiBlocked) return;
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
      return;
    }
    const k = e.key.toLowerCase();
    this.keys[k] = true;
    if (e.ctrlKey) this.keys['control'] = true;
    if (e.shiftKey) this.keys['shift'] = true;

    if (k === 't') {
      const mode = this.toggleTheme();
      this.callbacks?.onThemeChange?.(mode);
    }

    // Prevent browser native shortcuts (e.g. Ctrl+D bookmarking, Space scrolling)
    if (
      e.ctrlKey ||
      e.metaKey ||
      [' ', 'w', 'a', 's', 'd', 'c', 'q', 't', 'shift', 'control', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)
    ) {
      e.preventDefault();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    const k = e.key.toLowerCase();
    this.keys[k] = false;
    if (!e.ctrlKey) this.keys['control'] = false;
    if (!e.shiftKey) this.keys['shift'] = false;
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.target !== this.renderer.domElement) return;
    this.isDragging = true;
    this.prevPointer = { x: e.clientX, y: e.clientY };
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.isDragging) return;
    const rotSpeed = 0.0055;
    this.camYawOffset += (e.clientX - this.prevPointer.x) * rotSpeed;
    this.camPitchOffset = THREE.MathUtils.clamp(
      this.camPitchOffset + (e.clientY - this.prevPointer.y) * rotSpeed,
      -0.45,
      1.35
    );
    this.prevPointer = { x: e.clientX, y: e.clientY };
  };

  private onContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private onPointerUp = (): void => {
    this.isDragging = false;
  };

  private onTouchStart = (e: TouchEvent): void => {
    if (this.uiBlocked || e.target !== this.renderer.domElement) return;
    if (e.touches.length === 1) {
      this.touchStartY = e.touches[0].clientY;
    }
  };

  private onTouchMove = (e: TouchEvent): void => {
    if (this.uiBlocked || this.touchStartY === null || e.touches.length !== 1) return;
    if (e.target !== this.renderer.domElement) return;
    e.preventDefault();
    const y = e.touches[0].clientY;
    const dy = this.touchStartY - y;
    this.touchStartY = y;
    // Swiping up flies forward down -Z
    this.targetZ = THREE.MathUtils.clamp(
      this.targetZ - dy * 0.24,
      this.minZ,
      this.startZ
    );
  };

  private onTouchEnd = (): void => {
    this.touchStartY = null;
  };

  private onResize = (): void => {
    if (!this.container) return;
    const w = this.container.clientWidth;
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private bindEvents(): void {
    const dom = this.renderer.domElement;
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    dom.addEventListener('pointerdown', this.onPointerDown);
    dom.addEventListener('contextmenu', this.onContextMenu);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('touchstart', this.onTouchStart, { passive: true });
    dom.addEventListener('touchmove', this.onTouchMove, { passive: false });
    dom.addEventListener('touchend', this.onTouchEnd);
    window.addEventListener('resize', this.onResize);
  }

  private unbindEvents(): void {
    const dom = this.renderer.domElement;
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    dom.removeEventListener('pointerdown', this.onPointerDown);
    dom.removeEventListener('contextmenu', this.onContextMenu);
    window.removeEventListener('keyup', this.onKeyUp);
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('touchstart', this.onTouchStart);
    dom.removeEventListener('touchmove', this.onTouchMove);
    dom.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('resize', this.onResize);
  }

  private getInterpolatedEraAtmosphere(): {
    nearest: TimelineMilestone;
    atHorizon: boolean;
    elev: number;
    sunColor: number;
  } {
    let nearest = TIMELINE_MILESTONES[0];
    let minDist = Infinity;
    for (const m of TIMELINE_MILESTONES) {
      const d = Math.abs(this.currentZ - m.z);
      if (d < minDist) {
        minDist = d;
        nearest = m;
      }
    }

    const atHorizon = this.currentZ < HORIZON_GATE_Z + 28;

    // Interpolate sun elevation between adjacent milestones along -Z
    let elev = nearest.sunElevationDeg;
    let sunColor = nearest.sunColorHex;

    for (let i = 0; i < TIMELINE_MILESTONES.length - 1; i++) {
      const a = TIMELINE_MILESTONES[i];
      const b = TIMELINE_MILESTONES[i + 1];
      if (this.currentZ <= a.z && this.currentZ >= b.z) {
        const t = (a.z - this.currentZ) / Math.max(1, a.z - b.z);
        elev = THREE.MathUtils.lerp(a.sunElevationDeg, b.sunElevationDeg, t);
        const ca = new THREE.Color(a.sunColorHex);
        const cb = new THREE.Color(b.sunColorHex);
        ca.lerp(cb, t);
        sunColor = ca.getHex();
        break;
      }
    }

    return { nearest, atHorizon, elev, sunColor };
  }

  private animate = (): void => {
    this.rafId = requestAnimationFrame(this.animate);
    this.timer.update();
    const dt = Math.min(this.timer.getDelta(), 0.05);
    const elapsed = this.timer.getElapsed();

    // Keyboard linear runway movement
    if (!this.uiBlocked) {
      const boost = this.keys['shift'] ? 2.1 : 1.0;
      if (this.keys['w'] || this.keys['arrowup']) {
        this.targetZ -= 36 * boost * dt;
      }
      if (this.keys['s'] || this.keys['arrowdown']) {
        this.targetZ += 36 * boost * dt;
      }
      if (this.keys['a'] || this.keys['arrowleft']) {
        this.targetX -= 14 * dt;
      }
      if (this.keys['d'] || this.keys['arrowright']) {
        this.targetX += 14 * dt;
      }
      if (this.keys[' ']) {
        this.targetY += 16 * dt;
      }
      if (this.keys['c'] || this.keys['q'] || this.keys['control']) {
        this.targetY -= 16 * dt;
      }
    }

    this.targetZ = THREE.MathUtils.clamp(this.targetZ, this.minZ, this.startZ);
    this.targetX = THREE.MathUtils.clamp(this.targetX, -7.2, 7.2);
    this.targetY = THREE.MathUtils.clamp(this.targetY, 3.0, 38.0);

    const smooth = 1 - Math.exp(-7.5 * dt);
    this.currentZ = THREE.MathUtils.lerp(this.currentZ, this.targetZ, smooth);
    this.currentX = THREE.MathUtils.lerp(this.currentX, this.targetX, smooth);
    this.currentY = THREE.MathUtils.lerp(this.currentY, this.targetY, smooth);

    const bot = this.botController.group;
    bot.position.set(this.currentX, this.currentY, this.currentZ);

    const vz = (this.prevBotZ - this.currentZ) / Math.max(dt, 0.001);
    this.prevBotZ = this.currentZ;
    const speed = Math.abs(vz);
    const lateralTilt = (this.currentX - this.targetX) * 0.09;
    const forwardPitch = -THREE.MathUtils.clamp(vz * 0.014, -0.25, 0.35);

    if (this.starsPoints && this.starsPoints.visible) {
      this.starsPoints.rotation.y = elapsed * 0.012;
    }

    const { nearest, atHorizon } = this.getInterpolatedEraAtmosphere();
    this.updateSunAtmosphere();

    this.botController.update(
      elapsed,
      THREE.MathUtils.clamp(speed / 35, 0, 1.4),
      lateralTilt,
      forwardPitch,
      nearest.accentInt
    );

    // Animate milestone props
    if (this.milestoneRefs.cliboOrb) {
      this.milestoneRefs.cliboOrb.position.y = 8.5 + Math.sin(elapsed * 2.2) * 0.7;
    }
    this.milestoneRefs.satellites.forEach((sat) => {
      const a = (sat.userData.angle as number) + elapsed * 1.45;
      const r = sat.userData.radius as number;
      const cx = sat.userData.centerX as number;
      const cy = this.milestoneRefs.cliboOrb?.position.y ?? 8.5;
      sat.position.set(cx + Math.cos(a) * r, cy + Math.sin(a * 2) * 0.8, Math.sin(a) * r);
    });
    if (this.milestoneRefs.droneRing) {
      this.milestoneRefs.droneRing.rotation.z = elapsed * 0.9;
    }
    if (this.milestoneRefs.pulseRing) {
      const s = 1 + ((elapsed * 0.55) % 0.25);
      this.milestoneRefs.pulseRing.scale.set(s, s, 1);
    }
    this.milestoneRefs.horizonPylons.forEach((p, idx) => {
      p.rotation.y = elapsed * (idx === 0 ? 0.5 : -0.5);
    });
    this.milestoneRefs.billboards.forEach((b) => {
      b.lookAt(this.camera.position.x, b.getWorldPosition(new THREE.Vector3()).y, this.camera.position.z);
    });

    // Drift clouds
    this.clouds.forEach((c) => {
      c.mesh.position.x += c.speed * dt;
      if (c.mesh.position.x > 85) c.mesh.position.x = -85;
    });

    // Smooth 3D Orbit Camera around ClayBot with view freedom
    this.camDist = THREE.MathUtils.lerp(this.camDist, this.targetCamDist, 0.12);

    const cosPitch = Math.cos(this.camPitchOffset);
    const sinPitch = Math.sin(this.camPitchOffset);
    const sinYaw = Math.sin(this.camYawOffset);
    const cosYaw = Math.cos(this.camYawOffset);

    const desiredCamPos = new THREE.Vector3(
      bot.position.x + sinYaw * cosPitch * this.camDist,
      bot.position.y + sinPitch * this.camDist + 1.2,
      bot.position.z + cosYaw * cosPitch * this.camDist
    );

    this.camera.position.lerp(desiredCamPos, 0.15);
    this.camera.lookAt(bot.position.x, bot.position.y + 1.0, bot.position.z);

    if (nearest.id !== this.activeMilestoneId || atHorizon !== this.activeAtHorizon) {
      this.activeMilestoneId = nearest.id;
      this.activeAtHorizon = atHorizon;
      this.callbacks?.onActiveMilestoneChange?.(nearest, atHorizon);
    }

    const progress = THREE.MathUtils.clamp(
      (this.startZ - this.currentZ) / (this.startZ - this.minZ),
      0,
      1
    );
    this.callbacks?.onTelemetry?.({
      z: this.currentZ,
      altitude: this.currentY,
      speed,
      progress,
    });

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.unbindEvents();
    this.timer.dispose();
    this.botController.dispose();
    this.milestoneRefs.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
