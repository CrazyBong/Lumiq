'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface MarqueeProps {
  text: string;
  speed?: number;       // degrees per second / or normalized speed
  direction?: 1 | -1;  // 1 = left, -1 = right
  className?: string;
  variant?: 'primary' | 'secondary' | 'giant';
}

export function Marquee({
  text, speed = 100, direction = 1, className, variant = 'primary'
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2;
    const duration = totalWidth / speed;

    const anim = gsap.fromTo(track, 
      { x: direction === 1 ? 0 : -totalWidth },
      {
        x: direction === 1 ? -totalWidth : 0,
        duration,
        ease: 'none',
        repeat: -1,
      }
    );

    return () => {
      anim.kill();
    };
  }, [speed, direction]);

  const content = `${text} ✦ `.repeat(20);

  const variantClasses = {
    primary: "text-rosewater font-display font-extrabold uppercase py-4 border-y-2 border-nearblack bg-nearblack",
    secondary: "text-tangerine font-mono uppercase py-2 bg-nearblack",
    giant: "text-nearblack font-display font-extrabold uppercase py-8 opacity-5 select-none",
  };

  return (
    <div className={`overflow-hidden whitespace-nowrap select-none ${variantClasses[variant]} ${className || ''}`}>
      <div ref={trackRef} className="inline-flex will-change-transform">
        <span className="inline-block px-4">{content}</span>
        <span className="inline-block px-4" aria-hidden="true">{content}</span>
      </div>
    </div>
  );
}
