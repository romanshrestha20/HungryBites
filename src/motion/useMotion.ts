import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

type MotionRuntime = {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  Lenis: typeof import('lenis').default;
};

let motionRuntime: Promise<MotionRuntime> | undefined;

export function loadMotionRuntime() {
  motionRuntime ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([gsapModule, scrollModule, lenisModule]) => {
    const gsap = gsapModule.gsap;
    const ScrollTrigger = scrollModule.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger, Lenis: lenisModule.default };
  });
  return motionRuntime;
}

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

export function usePageMotion(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useEffect(() => {
    const element = root.current;
    if (reduced || !element) return;
    let alive = true;
    let dispose: (() => void) | undefined;
    void loadMotionRuntime().then(({ gsap, ScrollTrigger, Lenis }) => {
      if (!alive) return;
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.075,
        anchors: true,
        prevent: (node) => node instanceof HTMLDialogElement,
      });
      const updateScroll = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', updateScroll);
      gsap.ticker.add(tick);
      const documentRoot = document.documentElement;
      documentRoot.dataset.motionReady = 'true';
      let context: ReturnType<typeof gsap.context> | undefined;
      let resizeObserver: ResizeObserver | undefined;
      let refreshFrame: number | undefined;
      const refreshAfterLayout = () => {
        if (!alive || refreshFrame !== undefined) return;
        refreshFrame = requestAnimationFrame(() => {
          refreshFrame = undefined;
          if (alive) ScrollTrigger.refresh();
        });
      };
      try {
        context = gsap.context(() => {
        const hero = element.querySelector<HTMLElement>('#top');
        const heroTitle = hero?.querySelector<HTMLElement>('[data-motion-heading]');
        const heroCopy = hero?.querySelectorAll<HTMLElement>('[data-hero-item]');
        const heroImage = hero?.querySelector<HTMLElement>('[data-motion-parallax] img, [data-motion-parallax] [data-photo-placeholder]');

        if (heroTitle) {
          gsap.fromTo(heroTitle,
            { y: 12 },
            { y: 0, duration: .68, ease: 'power3.out' },
          );
        }
        if (heroCopy?.length) {
          gsap.fromTo(heroCopy,
            { y: 14 },
            { y: 0, duration: .48, stagger: .07, ease: 'power2.out', delay: .22 },
          );
        }
        if (heroImage) {
          gsap.fromTo(heroImage,
            { scale: 1.06 },
            { scale: 1, duration: .9, ease: 'power2.out' },
          );
        }

        element.querySelectorAll<HTMLElement>('[data-motion-heading]').forEach((heading) => {
          if (heading === heroTitle) return;
          gsap.fromTo(heading,
            { y: 14 },
            {
              y: 0, duration: .72, ease: 'power3.out',
              scrollTrigger: { trigger: heading, start: 'top 82%', once: true },
            },
          );
        });

        element.querySelectorAll<HTMLElement>('[data-motion-group]').forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(':scope > [data-motion-item]');
          if (!items.length) return;
          gsap.fromTo(items,
            { y: 12 },
            {
              y: 0, duration: .52, stagger: .07, ease: 'power2.out',
              scrollTrigger: { trigger: group, start: 'top 82%', once: true },
            },
          );
        });

        element.querySelectorAll<HTMLElement>('[data-motion-parallax]').forEach((frame) => {
          const media = frame.querySelector<HTMLElement>('img, [data-photo-placeholder]');
          if (!media) return;
          gsap.fromTo(media,
            { yPercent: 0 },
            {
              yPercent: -8, ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .65 },
            },
          );
        });

        const connector = element.querySelector<HTMLElement>('[data-motion-connector]');
        if (connector) {
          gsap.fromTo(connector, { scaleX: 0 }, {
            scaleX: 1, duration: .8, ease: 'power2.out',
            scrollTrigger: { trigger: connector.parentElement, start: 'top 82%', once: true },
          });
        }

        const footerWordmark = document.querySelector<HTMLElement>('[data-motion-footer]');
        if (footerWordmark) {
          gsap.fromTo(footerWordmark, { yPercent: 5 }, {
            yPercent: -3, ease: 'none',
            scrollTrigger: { trigger: footerWordmark.closest('footer'), start: 'top bottom', end: 'bottom bottom', scrub: .7 },
          });
        }
        }, element);
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(refreshAfterLayout);
          resizeObserver.observe(element);
        }
        void document.fonts?.ready.then(refreshAfterLayout);
        ScrollTrigger.refresh();
      } catch (error) {
        context?.revert();
        resizeObserver?.disconnect();
        if (refreshFrame !== undefined) cancelAnimationFrame(refreshFrame);
        gsap.ticker.remove(tick);
        lenis.off('scroll', updateScroll);
        lenis.destroy();
        delete documentRoot.dataset.motionReady;
        throw error;
      }
      dispose = () => {
        context?.revert();
        resizeObserver?.disconnect();
        if (refreshFrame !== undefined) cancelAnimationFrame(refreshFrame);
        gsap.ticker.remove(tick);
        lenis.off('scroll', updateScroll);
        lenis.destroy();
        delete documentRoot.dataset.motionReady;
      };
    }).catch(() => { delete document.documentElement.dataset.motionReady; });
    return () => { alive = false; dispose?.(); };
  }, [root, reduced]);
}
