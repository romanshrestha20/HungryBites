import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei/core/PerformanceMonitor.js';
import { MathUtils, Vector3 } from 'three';
import type { Group } from 'three';
import type { ExperienceProps, SceneDefinition } from './types';

function CanvasLifecycle({ onState }: Pick<ExperienceProps, 'onState'>) {
  const { gl, invalidate } = useThree();
  const ready = useRef(false);
  const contextLost = useRef(false);
  useFrame(() => {
    if (ready.current || contextLost.current || gl.getContext().isContextLost()) return;
    ready.current = true;
    onState(true);
  });
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      contextLost.current = true;
      ready.current = false;
      onState(false);
    };
    const restored = () => {
      contextLost.current = false;
      invalidate();
    };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, [gl, invalidate, onState]);
  return null;
}

function Choreography({ definition, sceneId, subject, ingredient, externalModel, reduced, compact, geometry, pointer, onSparkComplete }: ExperienceProps & { definition: SceneDefinition }) {
  const group = useRef<Group>(null);
  const position = useRef(new Vector3());
  const look = useRef(new Vector3());
  const { invalidate } = useThree();
  useEffect(() => {
    group.current?.scale.setScalar(reduced ? 1 : .79);
    invalidate();
  }, [sceneId, subject, reduced, invalidate]);
  useFrame(({ camera }, delta) => {
    const [x, y, z] = definition.camera;
    const mouse = reduced ? { x: 0, y: 0 } : pointer.current;
    position.current.set(x + mouse.x * .27, y - mouse.y * .21, z);
    camera.position.lerp(position.current, reduced ? 1 : 1 - Math.exp(-delta * 5));
    camera.lookAt(look.current.set(...definition.target));
    if (group.current && !reduced) {
      group.current.scale.setScalar(MathUtils.damp(group.current.scale.x, 1, 5, delta));
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y, ((geometry.current?.progress ?? .5) - .5) * .8, 5, delta);
    }
  });
  const View = definition.view;
  return <group ref={group}><Suspense fallback={null}><View compact={compact} subject={subject} ingredient={ingredient} externalModel={externalModel} reduced={reduced} onSparkComplete={onSparkComplete} /></Suspense></group>;
}

export default function Experience(props: ExperienceProps) {
  const { active, compact, reduced, scenes, sceneId, onState } = props;
  const [visible, setVisible] = useState(!document.hidden);
  const [dpr, setDpr] = useState(compact ? 1 : Math.min(devicePixelRatio, 1.5));
  const definition = scenes[sceneId];
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return <Canvas
    aria-hidden="true"
    gl={{ alpha: true, antialias: !compact, powerPreference: compact ? 'low-power' : 'default' }}
    frameloop={!visible || !active ? 'never' : reduced ? 'demand' : 'always'}
    dpr={Math.min(dpr, compact ? 1 : 1.5)}
    camera={{ fov: 40, near: .1, far: 55, position: [0, 3.8, 6] }}
    fallback={null}
  >
    <CanvasLifecycle onState={onState} />
    {!reduced && !compact && <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(devicePixelRatio, 1.5))} flipflops={2} onFallback={() => setDpr(1)} />}
    <hemisphereLight args={['#fff0d9', '#673c30', 1.35]} />
    <directionalLight position={[3, 5, 2]} color="#ffd2a5" intensity={3.1} />
    <directionalLight position={[-4, 2, -3]} color="#b65432" intensity={2} />
    {definition && <Choreography {...props} definition={definition} />}
  </Canvas>;
}
