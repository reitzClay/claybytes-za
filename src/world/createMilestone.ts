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
  _title: string,
  _subtitle: string,
  _accentHex: string,
  _width = 13,
  _height = 4.2
): { mesh: THREE.Mesh; dispose: () => void } {
  const geo = new THREE.BufferGeometry();
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const mesh = new THREE.Mesh(geo, mat);
  return {
    mesh,
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}

export function createMilestoneStructure(
  _milestone: TimelineMilestone,
  _scene: THREE.Scene,
  _refs: AnimatedMilestoneRefs
): void {
  // Bare basics: No milestone buildings or structures
}

export function createHorizonGate(
  _z: number,
  _scene: THREE.Scene,
  _refs: AnimatedMilestoneRefs
): void {
  // Bare basics: No horizon gate buildings or text signs
}
