import { lazy } from 'react';
import { Spices, Steam } from '../assets/Particles';
import type { SceneDefinition, SceneProps } from '../engine/types';

const Food = lazy(() => import('./Food').then(({ DishPlate }) => ({ default: DishPlate })));
const Pantry = lazy(() => import('./PantryScene').then(({ PantryScene }) => ({ default: PantryScene })));
const Journey = lazy(() => import('./JourneyScene').then(({ JourneyScene }) => ({ default: JourneyScene })));
const Model = lazy(() => import('@react-three/drei/core/Gltf.js').then(({ Gltf }) => ({ default: Gltf })));

function Spark({ reduced, onSparkComplete }: SceneProps) {
  return <Spices gathering reduced={reduced} onComplete={onSparkComplete} />;
}
function Kitchen(props: SceneProps) {
  if (props.externalModel) return <Model src={props.externalModel} />;
  if (props.subject === 'jar') return <Pantry {...props} />;
  return <Food subject={props.subject} reduced={props.reduced} compact={props.compact} />;
}
function Plate({ reduced, compact }: SceneProps) { return <Food subject="momo" reduced={reduced} compact={compact} />; }
function SteamOverlay({ reduced }: SceneProps) { return <group position={[0, 1.3, 0]}><Steam reduced={reduced} /></group>; }

export const scenes = {
  spark: { view: Spark, camera: [0, 3.9, 6], target: [0, .45, 0] },
  steam: { view: Plate, camera: [0, 3.9, 5.25], target: [0, .45, 0] },
  vapour: { view: SteamOverlay, camera: [0, 3.9, 5.25], target: [0, .45, 0] },
  kitchen: { view: Kitchen, camera: [0, 3.35, 4.65], target: [0, .4, 0] },
  pantry: { view: Pantry, camera: [0, 3.25, 4.9], target: [0, .74, 0] },
  journey: { view: Journey, camera: [1.6, 4.8, 6.2], target: [0, .15, 0] },
} satisfies Record<string, SceneDefinition>;
