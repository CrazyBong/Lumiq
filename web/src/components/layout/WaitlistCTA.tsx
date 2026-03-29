'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { WaitlistForm } from '@/components/features/waitlist/WaitlistForm';

export function WaitlistCTA() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content > *', {
        y: 40, opacity: 0, duration: 0.7,
        stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-content', start: 'top 80%' }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="waitlist-bottom" ref={containerRef} className="py-20 md:py-40 px-5 md:px-10 bg-nearblack overflow-hidden border-t-4 border-nearblack">
      <div className="max-w-4xl mx-auto cta-content flex flex-col items-center text-center">

        {/* Label */}
        <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-tangerine mb-6">
          EARLY ACCESS
        </span>

        {/* Heading */}
        <h2
          className="font-display font-extrabold uppercase text-rosewater mb-8 leading-[0.9]"
          style={{ fontSize: 'var(--text-3xl)' }}
        >
          get in early. <br className="hidden md:block" />
          it&apos;s free.
        </h2>

        {/* Subtext */}
        <p className="font-body text-white/70 max-w-xl mx-auto mb-12 leading-relaxed" style={{ fontSize: 'var(--text-lg)' }}>
          join the waitlist for <strong className="text-white">Varunastra</strong> and anything else we ship next. no spam. just the good stuff.
        </p>

        {/* Form Container with custom border contrast */}
        <div className="w-full max-w-md">
          <WaitlistForm inverted={true} />
        </div>

        {/* Proof Label */}
        <span className="mt-12 font-body text-xs md:text-sm font-bold uppercase tracking-widest text-white/40">
          be among the first - waitlist is open now
        </span>

      </div>
    </section>
  );
}
