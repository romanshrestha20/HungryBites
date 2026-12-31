import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';
import type { Group } from 'three';
import { randomGenerator } from '../assets/geometry';
import { Batch } from './Food';
import type { SceneProps } from '../engine/types';

const route = new CatmullRomCurve3([
  [-3.6,.02,-2], [-2.4,.02,-2], [-1.76,.02,-1.7], [-1.76,.02,-.7], [-1,.02,-.47], [0,.02,-.47], [0,.02,.7], [1,.02,1.45], [2.4,.02,1.45], [3.7,.02,1.45],
].map(([x,y,z]) => new Vector3(x,y + .22,z)), false, 'catmullrom', .19);

export function JourneyScene({ reduced }: SceneProps) {
  const lid = useRef<Group>(null);
  const buildings = useMemo(() => {
    const random = randomGenerator(67);
    return Array.from({ length: 88 }, (_, i) => {
      const x = (i % 11 - 5) * .63;
      const z = (Math.floor(i / 11) - 3.5) * .53;
      const h = .07 + random() * .2;
      return { position: [x, h / 2 - .04, z] as [number, number, number], scale: [.3 + random() * .18, h, .27 + random() * .16] as [number, number, number], color: ['#2f211b','#382b25','#48332a'][i % 3] };
    }).filter(({ position: [x,,z] }) => Math.hypot(x, z) > 1.25);
  }, []);
  useFrame((_, delta) => {
    if (lid.current) lid.current.rotation.x = reduced ? 0 : MathUtils.damp(lid.current.rotation.x, 0, 2.6, delta);
  });
  return <>
    <Batch pieces={buildings}><boxGeometry /><meshStandardMaterial roughness={.92} /></Batch>
    <mesh><tubeGeometry args={[route, 92, .025, 6, false]} /><meshStandardMaterial color="#ec773d" emissive="#a43f1b" emissiveIntensity={.85} /></mesh>
    <group position={[0,.045,0]} rotation-y={-.29}>
      <mesh position-y={.29}><boxGeometry args={[1.8,.56,1.35]} /><meshStandardMaterial color="#a77850" roughness={.87} /></mesh>
      <group ref={lid} position={[0,.59,-.68]} rotation-x={reduced ? 0 : -.91}>
        <mesh position-z={.68}><boxGeometry args={[1.9,.13,1.43]} /><meshStandardMaterial color="#c29569" roughness={.9} /></mesh>
        {[0,1,2,3].map((index) => <mesh key={index} position={[0,.071,.68]} rotation-y={index * Math.PI / 4}><boxGeometry args={[.58,.009,.038]} /><meshStandardMaterial color="#733620" roughness={.91} /></mesh>)}
      </group>
    </group>
  </>;
}
