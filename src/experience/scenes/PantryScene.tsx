import { useMemo } from 'react';
import { Spices } from '../assets/Particles';
import { SoftShadow } from '../assets/Tableware';
import { randomGenerator } from '../assets/geometry';
import { Batch } from './Food';
import type { SceneProps } from '../engine/types';

const ingredientKeys = ['timur', 'chili', 'turmeric', 'sesame', 'jimbu', 'garlic'];
export function PantryScene({ ingredient, reduced }: SceneProps) {
  const sediment = useMemo(() => {
    const random = randomGenerator(36);
    return Array.from({ length: 90 }, () => ({
      position: [(random() - .5) * 1.12, .15 + random() * .35, (random() - .5) * 1.12] as [number, number, number],
      scale: [.038,.017,.031] as [number, number, number],
      color: random() < .5 ? '#89361c' : '#c57535',
    }));
  }, []);
  return <>
    <SoftShadow />
    <group>
      <mesh position-y={.8}><cylinderGeometry args={[.71,.69,1.57,64]} /><meshPhysicalMaterial color="#d6b3a5" metalness={.18} roughness={.17} transparent opacity={.24} depthWrite={false} /></mesh>
      <mesh position-y={.66}><cylinderGeometry args={[.66,.645,1.22,64]} /><meshPhysicalMaterial color="#8f3011" roughness={.25} transparent opacity={.85} /></mesh>
      <Batch pieces={sediment}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial roughness={.62} /></Batch>
      <mesh position-y={1.57}><cylinderGeometry args={[.74,.74,.27,64]} /><meshStandardMaterial color="#24201d" roughness={.4} metalness={.35} /></mesh>
      <mesh position-y={.71} rotation-y={.15}><cylinderGeometry args={[.724,.724,.48,40,1,true,-.88,1.76]} /><meshStandardMaterial color="#d9b786" roughness={.94} /></mesh>
      <mesh position={[.095,.7,.728]} rotation-y={.15}><planeGeometry args={[.22,.025]} /><meshStandardMaterial color="#733720" /></mesh>
    </group>
    <Spices reduced={reduced} highlight={ingredientKeys.indexOf(ingredient)} />
  </>;
}
