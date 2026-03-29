'use client';

import { useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';

export function useMagnet(strength = 0.35) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    const btn = ref.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;

    gsap.to(btn, { 
      x, 
      y, 
      duration: 0.3, 
      ease: 'power2.out' 
    });
  };

  const handleMouseLeave = () => {
    gsap.to(ref.current, { 
      x: 0, 
      y: 0, 
      duration: 0.5, 
      ease: 'elastic.out(1, 0.3)' 
    });
  };

  useEffect(() => {
    const btn = ref.current;
    if (!btn) return;

    // Use media query to check for desktop (pointer: coarse means touch device)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return ref;
}
