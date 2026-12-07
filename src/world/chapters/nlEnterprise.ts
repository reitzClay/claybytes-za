import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildNlEnterprise(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -280);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const bldgGeo = new THREE.BoxGeometry(14, 14, 14);
  const bldgMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4 });
  const bldg = new THREE.Mesh(bldgGeo, bldgMat);
  bldg.position.set(0, 7, 0);
  group.add(bldg);
  disposables.push(bldgGeo, bldgMat);

  const milestone = TIMELINE_MILESTONES[7];
  if (milestone) {
    interactives.push({
      mesh: bldg,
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
