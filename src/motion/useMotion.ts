import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export type Stage = { id: string; left: number; top: number; width: number; height: number; progress: number };

export function useStages(root: RefObject<HTMLElement | null>, compact: boolean) {
  const [active, setActive] = useState<string>();
  const geometry = useRef<Stage | null>(null);
  const surface = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    const overlay = surface.current;
    if (!element || !overlay) return;
    let frame = 0;
    let previous: string | undefined;
    function update() {
      frame = 0;
      if (!element || !overlay) return;
      const windowHeight = window.innerHeight;
      let best = 0;
      let next: Stage | null = null;
      for (const anchor of element.querySelectorAll<HTMLElement>('[data-scene-anchor]')) {
        const { top, bottom, left, width, height } = anchor.getBoundingClientRect();
        const id = anchor.dataset.sceneAnchor;
        const intersection = Math.min(bottom, windowHeight) - Math.max(top, 0);
        if (!id || intersection <= 0) continue;
        const score = intersection / Math.min(height, windowHeight);
        if (score <= best) continue;
        best = score;
        const hero = id === 'steam';
        const mobileH = Math.min(height * .53, 420);
        next = {
          id, left: left + (hero && !compact ? width * .43 : 0),
          top: top + (hero ? compact ? 64 : 30 : 0),
          width: width * (hero && !compact ? .57 : 1),
          height: hero ? compact ? mobileH : height - 60 : height,
          progress: Math.max(0, Math.min(1, (windowHeight - top) / (windowHeight + height))),
        };
      }
      geometry.current = next;
      overlay.style.visibility = next ? 'visible' : 'hidden';
      if (next) {
        overlay.style.transform = `translate3d(${next.left}px,${next.top}px,0)`;
        overlay.style.width = `${next.width}px`;
        overlay.style.height = `${next.height}px`;
      }
      const id = next?.id;
      if (id !== previous) {
        previous = id;
        setActive(id);
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    for (const anchor of element.querySelectorAll('[data-scene-anchor]')) observer.observe(anchor);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [root, compact]);
  return { active, geometry, surface };
}

export function usePageMotion(root: RefObject<HTMLElement | null>, reduced: boolean, compact: boolean, imageReady: boolean) {
  useEffect(() => {
    if (reduced || compact || !imageReady) return;
    let alive = true;
    let dispose: (() => void) | undefined;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      if (!alive || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, prevent: (node) => node instanceof HTMLDialogElement });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      const context = gsap.context(() => {
        gsap.from('[data-hero-reveal]', { y: 12, opacity: .8, duration: .65, ease: 'power2.out', clearProps: 'all' });
        gsap.utils.toArray<HTMLElement>('section:not(#top) h2').forEach((heading) => {
          gsap.from(heading, { y: 14, opacity: .82, duration: .6, clearProps: 'all', scrollTrigger: { trigger: heading, start: 'top 88%', once: true } });
        });
      }, root.current);
      dispose = () => {
        context.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }).catch(() => { /* The page retains native scrolling and visible content. */ });
    return () => { alive = false; dispose?.(); };
  }, [root, reduced, compact, imageReady]);
}
