import { useMemo } from 'react';
import { Vector2 } from 'three';

export function Ceramic({ bowl = false, color = '#36251e' }: { bowl?: boolean; color?: string }) {
  const points = useMemo(() => (bowl
    ? [[.001,.03],[.34,.03],[.44,.11],[.54,.35],[.54,.40],[.51,.41],[.49,.38],[.38,.17],[.31,.13],[.001,.13]]
    : [[.001,.035],[1.24,.035],[1.54,.08],[1.74,.19],[1.76,.24],[1.72,.27],[1.67,.24],[1.42,.155],[1.19,.13],[.001,.13]])
    .map(([x, y]) => new Vector2(x, y)), [bowl]);
  return <mesh><latheGeometry args={[points, 64]} /><meshStandardMaterial color={color} roughness={.53} /></mesh>;
}

export function SoftShadow({ size = 5 }: { size?: number }) {
  return <mesh rotation-x={-Math.PI / 2} position-y={-.012}>
    <planeGeometry args={[size, size]} />
    <shaderMaterial transparent depthWrite={false}
      vertexShader="varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
      fragmentShader="varying vec2 vUv; void main(){float a=1.-smoothstep(.15,.5,length(vUv-.5)); gl_FragColor=vec4(.012,.006,.004,a*.66);}" />
  </mesh>;
}
