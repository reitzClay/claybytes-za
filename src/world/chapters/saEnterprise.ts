import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildSaEnterprise(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -100);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const buildingGeo = new THREE.BoxGeometry(14, 16, 14);
  const buildingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
  const building = new THREE.Mesh(buildingGeo, buildingMat);
  building.position.set(0, 8, 0);
  group.add(building);
  disposables.push(buildingGeo, buildingMat);

  const milestone = TIMELINE_MILESTONES[2];
  if (milestone) {
    interactives.push({
      mesh: building,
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
