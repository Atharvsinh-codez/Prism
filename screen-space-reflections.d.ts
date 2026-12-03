declare module 'screen-space-reflections' {
  import * as THREE from 'three';
  import { Effect } from 'postprocessing';

  export interface SSROptions {
    intensity?: number;
    power?: number;
    exponent?: number;
    distance?: number;
    fade?: number;
    roughnessFade?: number;
    thickness?: number;
    ior?: number;
    mip?: number;
    maxRoughness?: number;
    maxDepthDifference?: number;
    blend?: number;
    correction?: number;
    correctionRadius?: number;
    blur?: number;
    jitter?: number;
    jitterRoughness?: number;
    steps?: number;
    refineSteps?: number;
    spp?: number;
    missedRays?: boolean;
    useNormalMap?: boolean;
    useRoughnessMap?: boolean;
    resolutionScale?: number;
    qualityScale?: number;
    [key: string]: unknown;
  }

  export class SSREffect extends Effect {
    constructor(scene: THREE.Scene, camera: THREE.Camera, options?: SSROptions);
    selection: {
      set: (objects: THREE.Object3D[]) => void;
      add: (object: THREE.Object3D) => void;
      delete: (object: THREE.Object3D) => void;
      clear: () => void;
      [key: string]: unknown;
    };
    intensity: number;
    [key: string]: unknown;
  }

  export const defaultSSROptions: SSROptions;
}
