'use client';

import { useEffect } from 'react';
import { initLenis } from '@/lib/lenis';

export function ClientLenis() {
  useEffect(() => {
    const lenis = initLenis();
    return () => {
      lenis?.destroy();
    };
  }, []);

  return null;
}
