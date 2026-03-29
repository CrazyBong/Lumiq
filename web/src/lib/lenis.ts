'use client';

import Lenis from '@studio-freight/lenis';
import { gsap, ScrollTrigger } from './gsap';

export function initLenis() {
  if (typeof window === 'undefined') return null;

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    lerp: 0.1, // Added for slightly more responsive scroll inertia
    syncTouch: true, // Better mobile experience
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return lenis;
}
