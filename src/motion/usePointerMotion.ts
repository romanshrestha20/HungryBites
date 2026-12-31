import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { Stage } from './useMotion';

export function usePointerMotion({
  root, geometry, immersive, reduced,
}: {
  root: RefObject<HTMLElement | null>;
  geometry: RefObject<Stage | null>;
  immersive: boolean;
  reduced: boolean;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const site = root.current;
    const ring = cursor.current;
    if (!site || !ring || reduced) return;
    let magnet: HTMLElement | null = null;
    const clearMagnet = () => {
      magnet?.style.removeProperty('--magnet-x');
      magnet?.style.removeProperty('--magnet-y');
      magnet = null;
    };
    const reset = () => {
      clearMagnet();
      ring.hidden = true;
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const stage = geometry.current;
      const x = event.clientX;
      const y = event.clientY;
      const inStage = stage && x >= stage.left && x <= stage.left + stage.width && y >= stage.top && y <= stage.top + stage.height;
      const precise = event.pointerType !== 'touch';
      const action = precise ? target?.closest<HTMLElement>('[data-magnetic]') : null;
      if (magnet !== action) clearMagnet();
      if (action) {
        const rect = action.getBoundingClientRect();
        magnet = action;
        action.style.setProperty('--magnet-x', `${(x - rect.left - rect.width / 2) * .065}px`);
        action.style.setProperty('--magnet-y', `${(y - rect.top - rect.height / 2) * .15}px`);
      }
      if (precise || inStage) {
        pointer.current.x = x / window.innerWidth * 2 - 1;
        pointer.current.y = y / window.innerHeight * 2 - 1;
      }
      ring.hidden = !(immersive && precise && inStage && !target?.closest('a,button,input,label'));
      if (!ring.hidden) ring.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    site.addEventListener('pointermove', move, { passive: true });
    site.addEventListener('pointerleave', reset);
    site.addEventListener('pointercancel', reset);
    window.addEventListener('scroll', reset, { passive: true });
    return () => {
      site.removeEventListener('pointermove', move);
      site.removeEventListener('pointerleave', reset);
      site.removeEventListener('pointercancel', reset);
      window.removeEventListener('scroll', reset);
      reset();
    };
  }, [root, geometry, immersive, reduced]);

  return { cursor, pointer };
}
