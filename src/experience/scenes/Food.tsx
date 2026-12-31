import { useLayoutEffect, useMemo, useRef } from 'react';
import { Color, Object3D } from 'three';
import type { InstancedMesh } from 'three';
import { Ceramic, SoftShadow } from '../assets/Tableware';
import { pleatedDumpling, randomGenerator } from '../assets/geometry';
import { Steam } from '../assets/Particles';

interface Piece {
  position: [number, number, number];
  scale: [number, number, number];
  rotation?: [number, number, number];
  color: string;
}

export function Batch({ pieces, children }: { pieces: readonly Piece[]; children: React.ReactNode }) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const object = new Object3D();
    pieces.forEach((piece, index) => {
      object.position.set(...piece.position);
      object.scale.set(...piece.scale);
      object.rotation.set(...(piece.rotation ?? [0, 0, 0]));
      object.updateMatrix();
      mesh.current?.setMatrixAt(index, object.matrix);
      mesh.current?.setColorAt(index, new Color(piece.color));
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
      if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    }
  }, [pieces]);
  return <instancedMesh ref={mesh} args={[undefined, undefined, pieces.length]} frustumCulled={false}>{children}</instancedMesh>;
}

export function MomoPlate({ reduced, compact }: { reduced: boolean; compact: boolean }) {
  const dumplings = useMemo(() => Array.from({ length: 7 }, (_, index): Piece => {
    const angle = index * .86 + .15;
    return {
      position: [1.12 * Math.cos(angle), .14, 1.12 * Math.sin(angle)],
      scale: [1 + (index % 2) * .1, 1 + (index % 3) * .06, 1],
      rotation: [Math.sin(index) * .08, angle, Math.cos(index) * .11],
      color: ['#f1d8b7', '#f7e4c7', '#eac9a4'][index % 3],
    };
  }), []);
  const geometry = useMemo(() => pleatedDumpling({ compact }), [compact]);
  useLayoutEffect(() => () => geometry.dispose(), [geometry]);
  const flecks = useMemo(() => {
    const random = randomGenerator(89);
    return Array.from({ length: 80 }, (): Piece => {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random()) * .29;
      return { position: [Math.cos(angle) * radius, .344, Math.sin(angle) * radius], scale: [.018, .008, .016], color: random() > .5 ? '#e39951' : '#501d12' };
    });
  }, []);
  return <>
    <SoftShadow /><Ceramic />
    <Batch pieces={dumplings}><primitive attach="geometry" object={geometry} /><meshStandardMaterial roughness={.71} vertexColors /></Batch>
    <group position-y={.13} scale={.65}>
      <Ceramic bowl color="#211a18" />
      <mesh position-y={.325}><cylinderGeometry args={[.45, .405, .055, 48]} /><meshStandardMaterial color="#a13314" roughness={.57} /></mesh>
      <Batch pieces={flecks}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial roughness={.66} /></Batch>
    </group>
    <Steam reduced={reduced} />
  </>;
}

const bowlDishes = new Set(['rolls', 'soup', 'crunch']);
const grains = new Set(['rice', 'crunch', 'thali', 'crepe']);
const rings = new Set(['rings', 'soup', 'rolls']);
const triangular = new Set(['pastry', 'grill', 'skewers']);
const grainColors = ['#d3a24e', '#eadaad', '#ad692e', '#7a933b', '#a94627'];
export function DishPlate({ subject, reduced, compact }: { subject: string; reduced: boolean; compact: boolean }) {
  const bowl = bowlDishes.has(subject);
  const isGrain = grains.has(subject);
  const isRing = rings.has(subject);
  const isTriangle = triangular.has(subject);
  const pieces = useMemo(() => {
    const random = randomGenerator(821);
    const count = isGrain ? 210 : subject === 'soup' ? 34 : isTriangle ? 12 : 7;
    return Array.from({ length: count }, (_, i): Piece => {
      const angle = random() * Math.PI * 2;
      const r = Math.sqrt(random()) * (bowl ? .82 : 1.27);
      const isRice = subject === 'rice' || subject === 'thali';
      const size = isGrain ? .035 + random() * .04 : .17 + random() * .12;
      return {
        position: isGrain || subject === 'soup' ? [Math.cos(angle) * r, (bowl ? .48 : .22) + random() * .12, Math.sin(angle) * r] :
          [Math.cos(i * 2.4) * Math.sqrt(i / count) * 1.24, bowl ? .55 : .32, Math.sin(i * 2.4) * Math.sqrt(i / count) * 1.24],
        rotation: [isRing ? -Math.PI / 2 + random() * .35 : random() * .4, angle, isTriangle ? random() * .4 : 0],
        scale: isGrain ? [size * 1.45, size * .68, size] : [size * 1.2, size, size],
        color: isGrain ? grainColors[isRice && i % 4 !== 0 ? 1 : i % 5] :
          isRing ? (subject === 'rings' ? '#be6f28' : '#eee0bf') : isTriangle ? '#a84b24' : '#dfb35e',
      };
    });
  }, [subject, bowl, isGrain, isRing, isTriangle]);
  if (subject === 'momo') return <MomoPlate reduced={reduced} compact={compact} />;
  return <>
    <SoftShadow />
    {bowl ? <group scale={2.2}><Ceramic bowl /></group> : <Ceramic />}
    {subject === 'soup' && <mesh position-y={.43}><cylinderGeometry args={[.92,.8,.08,48]} /><meshStandardMaterial color="#a95625" roughness={.48} /></mesh>}
    {subject === 'crepe' && <mesh position-y={.18}><cylinderGeometry args={[1.3,1.3,.07,54]} /><meshStandardMaterial color="#dcae70" roughness={.85} /></mesh>}
    {subject === 'thali' && <group position={[.95,.15,.23]} scale={.48}><Ceramic bowl color="#606468" /><mesh position-y={.33}><cylinderGeometry args={[.43,.4,.06,36]} /><meshStandardMaterial color="#bf913f" /></mesh></group>}
    {subject === 'skewers' && [-.6,0,.6].map((x) => <mesh key={x} position={[x,.22,0]} rotation-x={Math.PI/2}><cylinderGeometry args={[.023,.023,2.7,8]} /><meshStandardMaterial color="#a47853" /></mesh>)}
    <Batch key={subject} pieces={pieces}>
      {isRing ? <torusGeometry args={[1.08,.22,10,26,subject === 'soup' ? 4.9 : 6.283]} /> :
        isTriangle ? <coneGeometry args={[1.18,1.16,subject === 'pastry' ? 3 : 5]} /> : <icosahedronGeometry args={[1, isGrain ? 0 : 2]} />}
      <meshStandardMaterial roughness={.7} />
    </Batch>
  </>;
}
