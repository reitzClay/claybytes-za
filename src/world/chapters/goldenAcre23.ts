import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildGoldenAcre23(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -48);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const shaftGeo = new THREE.BoxGeometry(8, 28, 8);
  const shaftMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.65,
    roughness: 0.1,
    metalness: 0.9,
  });
  const shaft = new THREE.Mesh(shaftGeo, shaftMat);
  shaft.position.set(0, 14, 0);
  group.add(shaft);
  disposables.push(shaftGeo, shaftMat);

  const milestone = TIMELINE_MILESTONES[1];
  if (milestone) {
    interactives.push({
      mesh: shaft,
      type: 'plaque',
      id: milestone.id,
      data: milestone,
    });
  }

  return {
    group,
    interactives,
    update() {},
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
