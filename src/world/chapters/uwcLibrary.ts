import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildUwcLibrary(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, 0);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const atriumGeo = new THREE.CylinderGeometry(12, 12, 16, 32, 1, true);
  const atriumMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.6,
    metalness: 0.2,
    side: THREE.BackSide,
  });
  const atrium = new THREE.Mesh(atriumGeo, atriumMat);
  atrium.position.set(0, 8, 0);
  group.add(atrium);
  disposables.push(atriumGeo, atriumMat);

  const milestone = TIMELINE_MILESTONES[0];
  if (milestone) {
    interactives.push({
      mesh: atrium,
      type: 'plaque',
      id: milestone.id,
      data: milestone,
    });
  }

  return {
    group,
    interactives,
    update(_elapsed, _playerT) {},
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
