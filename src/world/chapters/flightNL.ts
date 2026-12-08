import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildFlightNL(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -180);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const runwayGeo = new THREE.BoxGeometry(16, 0.2, 50);
  const runwayMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  const runway = new THREE.Mesh(runwayGeo, runwayMat);
  runway.position.set(0, 0, 0);
  group.add(runway);
  disposables.push(runwayGeo, runwayMat);

  const milestone = TIMELINE_MILESTONES[5];
  if (milestone) {
    interactives.push({
      mesh: runway,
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
