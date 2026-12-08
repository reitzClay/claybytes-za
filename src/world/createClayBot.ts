import * as THREE from 'three';

export interface ClayBotController {
  group: THREE.Group;
  trailPoints: THREE.Points;
  update: (
    elapsed: number,
    speedRatio: number,
    lateralTilt: number,
    forwardPitch: number,
    accentInt?: number
  ) => void;
  dispose: () => void;
}

export function createClayBot(scene: THREE.Scene): ClayBotController {
  const group = new THREE.Group();
  group.position.set(0, 4.2, 8);
  scene.add(group);

  const disposables: Array<{ dispose: () => void }> = [];

  // Torso
  const torsoGeo = new THREE.CylinderGeometry(0.55, 0.45, 1.3, 14);
  const torsoMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.28,
    metalness: 0.45,
  });
  const torso = new THREE.Mesh(torsoGeo, torsoMat);
  torso.castShadow = true;
  group.add(torso);
  disposables.push(torsoGeo, torsoMat);

  // Chest core badge
  const coreGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 16);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, toneMapped: false });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.rotation.x = Math.PI / 2;
  core.position.set(0, 0.18, -0.49);
  group.add(core);
  disposables.push(coreGeo, coreMat);

  // Head + Glowing Visor
  const headGeo = new THREE.SphereGeometry(0.46, 18, 18);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.22,
    metalness: 0.2,
  });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 0.96;
  head.castShadow = true;
  group.add(head);
  disposables.push(headGeo, headMat);

  const visorGeo = new THREE.BoxGeometry(0.68, 0.22, 0.34);
  const visorMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, toneMapped: false });
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.position.set(0, 0.98, -0.32);
  group.add(visor);
  disposables.push(visorGeo, visorMat);

  // Twin Jetpack Thrusters + Flame Cones
  const flames: THREE.Mesh[] = [];
  const packGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.85, 10);
  const packMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.82,
    roughness: 0.3,
  });
  const flameGeo = new THREE.ConeGeometry(0.15, 0.8, 10);
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.88,
    toneMapped: false,
  });
  disposables.push(packGeo, packMat, flameGeo, flameMat);

  [-0.28, 0.28].forEach((tx) => {
    const pack = new THREE.Mesh(packGeo, packMat);
    pack.position.set(tx, -0.05, 0.48);
    pack.castShadow = true;
    group.add(pack);

    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.rotation.x = Math.PI;
    flame.position.set(tx, -0.78, 0.48);
    group.add(flame);
    flames.push(flame);
  });

  // Subtle underglow point light on ClayBot
  const botLight = new THREE.PointLight(0x22d3ee, 1.4, 12);
  botLight.position.set(0, -0.5, 0.4);
  group.add(botLight);

  // Jetpack Particle Trail
  const trailMax = 84;
  const trailPos = new Float32Array(trailMax * 3);
  for (let i = 0; i < trailMax; i++) {
    trailPos[i * 3] = group.position.x;
    trailPos[i * 3 + 1] = group.position.y - 0.6;
    trailPos[i * 3 + 2] = group.position.z + i * 0.1;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trailMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.36,
    transparent: true,
    opacity: 0.72,
    toneMapped: false,
  });
  const trailPoints = new THREE.Points(trailGeo, trailMat);
  trailPoints.frustumCulled = false;
  scene.add(trailPoints);
  disposables.push(trailGeo, trailMat);

  let trailIdx = 0;
  const targetColor = new THREE.Color(0x22d3ee);

  return {
    group,
    trailPoints,
    update(elapsed, speedRatio, lateralTilt, forwardPitch, accentInt) {
      if (accentInt !== undefined) {
        targetColor.setHex(accentInt);
        visorMat.color.lerp(targetColor, 0.08);
        coreMat.color.lerp(targetColor, 0.08);
        flameMat.color.lerp(targetColor, 0.08);
        trailMat.color.lerp(targetColor, 0.08);
        botLight.color.lerp(targetColor, 0.08);
      }

      // Hover bob & banking
      const bob = Math.sin(elapsed * 3.1) * 0.14;
      torso.position.y = bob;
      head.position.y = 0.96 + bob;
      visor.position.y = 0.98 + bob;
      core.position.y = 0.18 + bob;

      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, lateralTilt, 0.14);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, forwardPitch, 0.14);

      flames.forEach((f, idx) => {
        const s = 0.75 + Math.min(1.6, speedRatio * 1.1) + Math.sin(elapsed * 28 + idx) * 0.18;
        f.scale.set(1, s, 1);
        f.position.y = -0.76 + bob - (s - 1) * 0.22;
      });

      trailPos[trailIdx * 3] = group.position.x + (Math.random() - 0.5) * 0.28;
      trailPos[trailIdx * 3 + 1] = group.position.y - 0.55 + bob + (Math.random() - 0.5) * 0.18;
      trailPos[trailIdx * 3 + 2] = group.position.z + 0.55 + (Math.random() - 0.5) * 0.22;
      trailIdx = (trailIdx + 1) % trailMax;
      (trailGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
