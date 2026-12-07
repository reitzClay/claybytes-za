import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildWeirdHub(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -220);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const hubGeo = new THREE.BoxGeometry(15, 12, 15);
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 });
  const hub = new THREE.Mesh(hubGeo, hubMat);
  hub.position.set(0, 6, 0);
  group.add(hub);
  disposables.push(hubGeo, hubMat);

  const milestone = TIMELINE_MILESTONES[6];
  if (milestone) {
    interactives.push({
      mesh: hub,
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
