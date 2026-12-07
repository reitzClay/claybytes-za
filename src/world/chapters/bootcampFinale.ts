import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '../../data/timeline';
import type { ChapterBuildResult } from '../StoryScene';

export function buildBootcampFinale(scene: THREE.Scene): ChapterBuildResult {
  const group = new THREE.Group();
  group.position.set(0, 0, -360);
  scene.add(group);

  const interactives: ChapterBuildResult['interactives'] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const studioGeo = new THREE.BoxGeometry(18, 12, 22);
  const studioMat = new THREE.MeshStandardMaterial({
    color: 0x064e3b,
    roughness: 0.2,
    metalness: 0.8,
  });
  const studio = new THREE.Mesh(studioGeo, studioMat);
  studio.position.set(0, 6, 0);
  group.add(studio);
  disposables.push(studioGeo, studioMat);

  const bootcampChapter = TIMELINE_MILESTONES.find((c) => c.id === '2026-dec-bootcamp');
  if (bootcampChapter) {
    interactives.push({
      mesh: studio,
      type: 'bootcamp',
      id: bootcampChapter.id,
      data: bootcampChapter,
    });
  }

  return {
    group,
    interactives,
    update(_elapsed) {},
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
