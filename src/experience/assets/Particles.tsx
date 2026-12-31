import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import { Color, MathUtils, Object3D } from 'three';
import type { InstancedMesh, Points } from 'three';
import { randomGenerator } from './geometry';

const palette = ['#9a4735', '#b24729', '#d2a449', '#eee0ac', '#788348', '#b77954'];
export function Spices({ gathering = false, reduced = false, highlight = -1, onComplete }: {
  gathering?: boolean; reduced?: boolean; highlight?: number; onComplete?: () => void;
}) {
  const ref = useRef<InstancedMesh>(null);
  const time = useRef(0);
  const done = useRef(false);
  const data = useMemo(() => {
    const random = randomGenerator(82);
    return Array.from({ length: 156 }, (_, i) => ({
      angle: random() * Math.PI * 2, radius: .95 + random() * 1.6, y: random() * 1.9,
      size: .022 + random() * .047, spin: random() * 2, kind: i % palette.length,
    }));
  }, []);
  const dummy = useMemo(() => new Object3D(), []);
  function draw(t: number) {
    const mesh = ref.current;
    if (!mesh) return;
    const gather = gathering ? MathUtils.smoothstep(t, 0, .66) : 1;
    data.forEach((particle, i) => {
      const angle = particle.angle + t * .15 * particle.spin;
      const radius = particle.radius + (1 - gather) * 3;
      const focus = highlight === particle.kind;
      dummy.position.set(Math.cos(angle) * radius, (gathering ? .05 + particle.y : .05 + particle.y * (focus ? .55 : .12)) + (reduced ? 0 : .045 * Math.sin(t * 2 + i)), Math.sin(angle) * radius);
      const scale = particle.size * (focus ? 1.8 : 1) * (gathering ? .17 + gather : 1);
      const length = [.9, 2.3, .65, 1.55, 2.6, 1.1][particle.kind];
      dummy.scale.set(scale * length, scale * .58, scale);
      dummy.rotation.set(i, angle, t + i);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }
  useLayoutEffect(() => {
    palette.forEach((_, kind) => {
      data.forEach((particle, i) => {
        if (particle.kind === kind) ref.current?.setColorAt(i, new Color(palette[kind]));
      });
    });
    if (ref.current?.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [data]);
  useFrame((_, delta) => {
    time.current += delta;
    draw(reduced ? 1 : time.current);
    if (gathering && !done.current && (reduced || time.current >= .76)) {
      done.current = true;
      onComplete?.();
    }
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, data.length]} frustumCulled={false}>
    <icosahedronGeometry args={[1, 0]} /><meshStandardMaterial roughness={.85} />
  </instancedMesh>;
}

export function Steam({ reduced }: { reduced: boolean }) {
  const points = useRef<Points>(null);
  const time = useRef(0);
  const seeds = useMemo(() => {
    const random = randomGenerator(569);
    return Array.from({ length: 58 }, () => [random(), random(), random()]);
  }, []);
  const positions = useMemo(() => new Float32Array(seeds.length * 3), [seeds]);
  useFrame((_, delta) => {
    if (!points.current) return;
    time.current += reduced ? 0 : delta;
    seeds.forEach(([a, b, c], i) => {
      const age = (a + time.current * .26) % 1;
      positions[i * 3] = (b - .5) * (1.2 + age) + Math.sin(age * 5 + c * 6) * age * .28;
      positions[i * 3 + 1] = .45 + age * 1.65;
      positions[i * 3 + 2] = (c - .5) * .85;
    });
    points.current.geometry.attributes.position.needsUpdate = true;
  });
  return <points ref={points} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <shaderMaterial transparent depthWrite={false}
      vertexShader="varying float vAlpha; void main(){vAlpha=(1.-clamp((position.y-.7)/1.5,0.,1.))*.085; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=200./max(1.,-p.z);}"
      fragmentShader="varying float vAlpha; void main(){float r=distance(gl_PointCoord,vec2(.5));gl_FragColor=vec4(.93,.85,.77,(1.-smoothstep(.02,.5,r))*vAlpha);}" />
  </points>;
}
