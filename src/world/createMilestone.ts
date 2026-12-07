import * as THREE from 'three';
import type { TimelineMilestone } from '../data/timeline';

export interface AnimatedMilestoneRefs {
  cliboOrb?: THREE.Mesh;
  satellites: THREE.Mesh[];
  pulseRing?: THREE.Mesh;
  droneRing?: THREE.Mesh;
  horizonPylons: THREE.Mesh[];
  billboards: THREE.Mesh[];
  dispose: () => void;
}

export function createHoloSign(
  title: string,
  subtitle: string,
  accentHex: string,
  width = 13,
  height = 4.2
): { mesh: THREE.Mesh; dispose: () => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 206;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(6, 11, 24, 0.94)';
  ctx.fillRect(4, 4, 632, 198);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 7;
  ctx.strokeRect(6, 6, 628, 194);

  // Subtle corner accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(14, 14, 10, 178);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 34px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 326, 82, 580);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText(subtitle, 326, 138, 580);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const geo = new THREE.PlaneGeometry(width, height);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);

  return {
    mesh,
    dispose() {
      tex.dispose();
      geo.dispose();
      mat.dispose();
    },
  };
}

function createWindowTexture(accent = '#38bdf8', bg = '#07223a'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 512);
  for (let y = 10; y < 502; y += 16) {
    for (let x = 8; x < 120; x += 18) {
      const lit = Math.random() > 0.34;
      ctx.fillStyle = lit ? (Math.random() > 0.78 ? '#e0f2fe' : accent) : '#0c3554';
      ctx.fillRect(x, y, 11, 8);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function createMilestoneStructure(
  milestone: TimelineMilestone,
  scene: THREE.Scene,
  refs: AnimatedMilestoneRefs
): void {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();
  root.position.set(0, 0, milestone.z);
  scene.add(root);

  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Year Pylon Archway framing the highway at each milestone
  const pylonGeo = track(new THREE.BoxGeometry(0.55, 7.5, 0.55));
  const pylonMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: milestone.accentInt,
      emissiveIntensity: 0.45,
      metalness: 0.6,
      roughness: 0.3,
    })
  );
  [-7.2, 7.2].forEach((px) => {
    const pylon = new THREE.Mesh(pylonGeo, pylonMat);
    pylon.position.set(px, 3.75, 0);
    pylon.castShadow = true;
    root.add(pylon);
  });

  // Era strip across the runway edge
  const stripGeo = track(new THREE.BoxGeometry(14.4, 0.14, 0.65));
  const stripMat = track(
    new THREE.MeshBasicMaterial({ color: milestone.accentInt, toneMapped: false })
  );
  const strip = new THREE.Mesh(stripGeo, stripMat);
  strip.position.set(0, 0.08, 0);
  root.add(strip);

  switch (milestone.structureType) {
    case 'university': {
      // Left: Classical UWC Building + Glowing University Doors
      const uniGroup = new THREE.Group();
      uniGroup.position.set(-16.5, 0, -2);
      uniGroup.rotation.y = Math.PI * 0.22;
      root.add(uniGroup);

      const bodyGeo = track(new THREE.BoxGeometry(13, 6.5, 9));
      const bodyMat = track(
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.72 })
      );
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 3.25;
      body.castShadow = true;
      body.receiveShadow = true;
      uniGroup.add(body);

      const roofGeo = track(new THREE.ConeGeometry(9.6, 4.2, 4));
      const roofMat = track(
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 })
      );
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 8.6;
      roof.castShadow = true;
      uniGroup.add(roof);

      const doorGeo = track(new THREE.BoxGeometry(3.4, 4.8, 0.5));
      const doorMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a, toneMapped: false }));
      const door = new THREE.Mesh(doorGeo, doorMat);
      door.position.set(0, 2.4, 4.65);
      uniGroup.add(door);

      const colGeo = track(new THREE.CylinderGeometry(0.45, 0.5, 6.2, 12));
      const colMat = track(new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.4 }));
      [-3.3, 3.3].forEach((px) => {
        const col = new THREE.Mesh(colGeo, colMat);
        col.position.set(px, 3.1, 4.9);
        col.castShadow = true;
        uniGroup.add(col);
      });

      const sign = createHoloSign(
        '2012 // UNIVERSITY DOORS',
        'UWC Social Science + PGDIT & WC Gov',
        milestone.accentHex
      );
      sign.mesh.position.set(0, 13.2, 0);
      uniGroup.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);

      // Right: Western Cape Gov Oracle Pillar Monument
      const govGeo = track(new THREE.BoxGeometry(7, 8, 5));
      const govMat = track(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }));
      const govBlock = new THREE.Mesh(govGeo, govMat);
      govBlock.position.set(15.5, 4, -2);
      govBlock.castShadow = true;
      root.add(govBlock);
      break;
    }

    case 'foundations': {
      // Santam & Metropolitan Health Enterprise Integration Blocks
      const winTex = track(createWindowTexture('#fb923c', '#1f1624'));
      const entMat = track(
        new THREE.MeshStandardMaterial({
          map: winTex,
          emissive: 0xea580c,
          emissiveMap: winTex,
          emissiveIntensity: 0.4,
          roughness: 0.3,
          metalness: 0.55,
        })
      );

      const santamGeo = track(new THREE.BoxGeometry(8, 16, 8));
      const santam = new THREE.Mesh(santamGeo, entMat);
      santam.position.set(-16, 8, 0);
      santam.castShadow = true;
      root.add(santam);

      const mhgGeo = track(new THREE.BoxGeometry(8, 19, 8));
      const mhg = new THREE.Mesh(mhgGeo, entMat);
      mhg.position.set(16, 9.5, 0);
      mhg.castShadow = true;
      root.add(mhg);

      // Overhead ESB Data Bridge connecting Santam <-> MHG
      const bridgeGeo = track(new THREE.BoxGeometry(30, 0.85, 1.8));
      const bridgeMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          emissive: 0xfb923c,
          emissiveIntensity: 0.45,
        })
      );
      const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
      bridge.position.set(0, 12.5, 0);
      root.add(bridge);

      const sign = createHoloSign(
        '2013–2017 // SA ENTERPRISE',
        'Santam Guidewire/CRM365 • MHG IBM MQ',
        milestone.accentHex
      );
      sign.mesh.position.set(0, 16.5, 0);
      root.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);
      break;
    }

    case 'prototyping': {
      // Left: ClayBytes v1 AWS WebRTC Dish Tower
      const baseGeo = track(new THREE.CylinderGeometry(4.5, 5.5, 2.2, 16));
      const baseMat = track(new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6 }));
      const dishBase = new THREE.Mesh(baseGeo, baseMat);
      dishBase.position.set(-15, 1.1, 0);
      dishBase.castShadow = true;
      root.add(dishBase);

      const mastGeo = track(new THREE.CylinderGeometry(0.4, 0.6, 10, 10));
      const mast = new THREE.Mesh(mastGeo, baseMat);
      mast.position.set(-15, 7, 0);
      root.add(mast);

      const dishGeo = track(new THREE.ConeGeometry(4.2, 2.4, 24, 1, true));
      const dishMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x22d3ee,
          side: THREE.DoubleSide,
          roughness: 0.2,
          metalness: 0.7,
        })
      );
      const dish = new THREE.Mesh(dishGeo, dishMat);
      dish.position.set(-15, 12.2, 0);
      dish.rotation.x = Math.PI * 0.35;
      dish.rotation.z = -Math.PI * 0.2;
      root.add(dish);

      // Right: Agricon Drone IoT Telemetry Pad
      const padGeo = track(new THREE.CylinderGeometry(6, 7, 1.2, 20));
      const pad = new THREE.Mesh(padGeo, baseMat);
      pad.position.set(15, 0.6, 0);
      pad.receiveShadow = true;
      root.add(pad);

      const droneRingGeo = track(new THREE.TorusGeometry(4.6, 0.16, 10, 36));
      const droneRingMat = track(
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, toneMapped: false })
      );
      const droneRing = new THREE.Mesh(droneRingGeo, droneRingMat);
      droneRing.rotation.x = Math.PI / 2;
      droneRing.position.set(15, 5.5, 0);
      root.add(droneRing);
      refs.droneRing = droneRing;

      const sign = createHoloSign(
        '2018–2021 // CLAYBYTES v1',
        'AWS OpenVidu WebRTC • Agricon IoT Drones',
        milestone.accentHex
      );
      sign.mesh.position.set(0, 14.5, 0);
      root.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);
      break;
    }

    case 'corporate': {
      // 33-Floor European Corporate Canyon flanking BOTH sides of the highway
      const winTex = track(createWindowTexture('#38bdf8', '#07223a'));
      const towerMat = track(
        new THREE.MeshStandardMaterial({
          map: winTex,
          emissive: 0x0284c7,
          emissiveMap: winTex,
          emissiveIntensity: 0.55,
          roughness: 0.2,
          metalness: 0.7,
        })
      );

      const canyonSpecs: Array<[number, number, number, number, number]> = [
        [-16, 12, 8.5, 42, 8.5],  // ABB E-Mobility
        [16, 10, 8, 36, 8],       // Omnia Retail
        [-17, -6, 9, 46, 9],      // Belastingdienst 33F Hero
        [16.5, -8, 8.5, 40, 8.5], // Gardsign.nl
        [-16, -24, 8, 34, 8],     // Detransparantebroker
        [16, -24, 9, 44, 9],      // DICTU via TCS
      ];

      const spireGeo = track(new THREE.CylinderGeometry(0.12, 0.35, 7, 8));
      const spireMat = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }));
      const altRingGeo = track(new THREE.TorusGeometry(6.6, 0.14, 8, 32));

      canyonSpecs.forEach(([x, zOff, w, h, d], idx) => {
        const geo = track(new THREE.BoxGeometry(w, h, d));
        const tower = new THREE.Mesh(geo, towerMat);
        tower.position.set(x, h / 2, zOff);
        tower.castShadow = true;
        tower.receiveShadow = true;
        root.add(tower);

        if (idx % 2 === 0) {
          const spire = new THREE.Mesh(spireGeo, spireMat);
          spire.position.set(x, h + 3.5, zOff);
          root.add(spire);
        }

        if (idx === 2 || idx === 5) {
          [14, 26, 38].forEach((alt) => {
            const r = new THREE.Mesh(altRingGeo, spireMat);
            r.rotation.x = Math.PI / 2;
            r.position.set(x, alt, zOff);
            root.add(r);
          });
        }
      });

      const sign = createHoloSign(
        '2022–2025 // 33F EU CANYON',
        'ABB • Omnia • Gardsign • Belastingdienst • DICTU',
        milestone.accentHex,
        15,
        4.6
      );
      sign.mesh.position.set(0, 26, -6);
      root.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);
      break;
    }

    case 'clibo': {
      // Agentic AI & Clibo Lab: Levitating Violet Sphere + Satellites + Prodin Monolith
      const plinthGeo = track(new THREE.CylinderGeometry(7.5, 9.2, 2, 24));
      const plinthMat = track(
        new THREE.MeshStandardMaterial({ color: 0x2e1065, roughness: 0.38, metalness: 0.55 })
      );
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.position.set(16, 1, 0);
      plinth.castShadow = true;
      root.add(plinth);

      const orbGeo = track(new THREE.SphereGeometry(3.1, 28, 28));
      const orbMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xa855f7,
          emissive: 0x7e22ce,
          emissiveIntensity: 0.95,
          roughness: 0.15,
          metalness: 0.65,
        })
      );
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(16, 8.5, 0);
      root.add(orb);
      refs.cliboOrb = orb;

      const satGeo = track(new THREE.OctahedronGeometry(0.75));
      [0x22d3ee, 0xf59e0b, 0x10b981, 0xf472b6].forEach((col, idx) => {
        const satMat = track(new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.userData = {
          angle: idx * ((Math.PI * 2) / 4),
          radius: 6.0,
          centerX: 16,
        };
        root.add(sat);
        refs.satellites.push(sat);
      });

      // Left: Prodin "Rosetta Stone" MCP Monolith
      const monoGeo = track(new THREE.BoxGeometry(6.5, 14, 3));
      const monoMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x1e1b4b,
          emissive: 0x6d28d9,
          emissiveIntensity: 0.35,
          metalness: 0.7,
          roughness: 0.25,
        })
      );
      const monolith = new THREE.Mesh(monoGeo, monoMat);
      monolith.position.set(-15.5, 7, 0);
      monolith.castShadow = true;
      root.add(monolith);

      const sign = createHoloSign(
        '2026 // AGENTIC AI & CLIBO',
        'Prodin Spring AI + MCP • Clibo Play Store App',
        milestone.accentHex
      );
      sign.mesh.position.set(0, 15.5, 0);
      root.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);
      break;
    }

    case 'bootcamp': {
      // THE FINALE HUB: Grand Emerald Glass Maker Studio straddling a ceremonial plaza
      const plazaGeo = track(new THREE.CylinderGeometry(20, 22, 1.4, 32));
      const plazaMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x042f2e,
          roughness: 0.4,
          metalness: 0.35,
        })
      );
      const plaza = new THREE.Mesh(plazaGeo, plazaMat);
      plaza.position.set(0, -0.68, -4);
      plaza.receiveShadow = true;
      root.add(plaza);

      // Twin Emerald Glass Maker Pavilions flanking the Finale Runway
      const glassMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.5,
          roughness: 0.12,
          metalness: 0.45,
        })
      );
      const roofMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x34d399,
          emissive: 0x059669,
          emissiveIntensity: 0.65,
        })
      );

      [-15.5, 15.5].forEach((bx) => {
        const hallGeo = track(new THREE.BoxGeometry(10.5, 7.5, 13));
        const hall = new THREE.Mesh(hallGeo, glassMat);
        hall.position.set(bx, 3.75, -4);
        hall.castShadow = true;
        root.add(hall);

        const capGeo = track(new THREE.BoxGeometry(12.2, 0.85, 14.5));
        const cap = new THREE.Mesh(capGeo, roofMat);
        cap.position.set(bx, 7.9, -4);
        root.add(cap);
      });

      // Overhead Holographic IDE Archway
      const archGeo = track(new THREE.BoxGeometry(36, 1.1, 2.2));
      const arch = new THREE.Mesh(archGeo, roofMat);
      arch.position.set(0, 10.5, -4);
      root.add(arch);

      const pulseGeo = track(new THREE.TorusGeometry(13.5, 0.22, 12, 64));
      const pulseMat = track(
        new THREE.MeshBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.85,
          toneMapped: false,
        })
      );
      const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
      pulseRing.rotation.x = Math.PI / 2;
      pulseRing.position.set(0, 0.35, -4);
      root.add(pulseRing);
      refs.pulseRing = pulseRing;

      const bootLight = new THREE.PointLight(0x10b981, 3.2, 45);
      bootLight.position.set(0, 10, -4);
      root.add(bootLight);

      const sign = createHoloSign(
        'END OF TIMELINE — START YOURS',
        'ClayBytes 1-Month AI IDE Bootcamp (Dec 2026)',
        milestone.accentHex,
        16,
        5
      );
      sign.mesh.position.set(0, 15.2, -4);
      root.add(sign.mesh);
      refs.billboards.push(sign.mesh);
      disposables.push(sign);
      break;
    }
  }

  const prevDispose = refs.dispose;
  refs.dispose = () => {
    prevDispose();
    disposables.forEach((d) => d.dispose());
  };
}

export function createHorizonGate(
  z: number,
  scene: THREE.Scene,
  refs: AnimatedMilestoneRefs
): void {
  const disposables: Array<{ dispose: () => void }> = [];
  const root = new THREE.Group();
  root.position.set(0, 0, z);
  scene.add(root);

  const pylonGeo = new THREE.BoxGeometry(0.9, 10, 0.9);
  const pylonMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    wireframe: true,
    transparent: true,
    opacity: 0.75,
    toneMapped: false,
  });
  disposables.push(pylonGeo, pylonMat);

  [-8, 8].forEach((x) => {
    const p = new THREE.Mesh(pylonGeo, pylonMat);
    p.position.set(x, 5, 0);
    root.add(p);
    refs.horizonPylons.push(p);
  });

  // Dashed road extension fading ahead into horizon
  const dashGeo = new THREE.BoxGeometry(0.6, 0.08, 3.2);
  const dashMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.55,
    toneMapped: false,
  });
  disposables.push(dashGeo, dashMat);

  for (let i = 0; i < 8; i++) {
    const dash = new THREE.Mesh(dashGeo, dashMat);
    dash.position.set(0, 0.06, -i * 6.5);
    root.add(dash);
  }

  const sign = createHoloSign(
    'NEXT CHAPTER LOADING: 2027 JAN',
    'ROAD GROWS WITH EVERY BUILD',
    '#22d3ee',
    15,
    4.5
  );
  sign.mesh.position.set(0, 9.8, 0);
  root.add(sign.mesh);
  refs.billboards.push(sign.mesh);
  disposables.push(sign);

  const prevDispose = refs.dispose;
  refs.dispose = () => {
    prevDispose();
    disposables.forEach((d) => d.dispose());
  };
}
