'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { MagnetButton } from '@/components/ui/MagnetButton';
import { Zap, Circle, Lock } from 'lucide-react';

export function Products() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.section-label', {
        y: 20, opacity: 0, duration: 0.6,
        scrollTrigger: { trigger: '.section-label', start: 'top 85%' }
      });
      gsap.from('.section-title', {
        y: 20, opacity: 0, duration: 0.7, delay: 0.1,
        scrollTrigger: { trigger: '.section-title', start: 'top 85%' }
      });
      
      // Ensure cards are visible immediately if scrollTrigger fails or for faster feedback
      gsap.set('.product-card', { opacity: 0, y: 60 });
      
      gsap.to('.product-card', {
        y: 0, opacity: 1, duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.products-grid', start: 'top 80%' }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" ref={containerRef} className="py-16 md:py-32 px-5 md:px-10 lg:px-20 max-w-7xl mx-auto bg-rosewater">
      <div className="mb-16">
        <span className="section-label inline-block font-mono text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-accent mb-4">
          WHAT&apos;S SHIPPING
        </span>
        <h2 className="section-title font-display font-extrabold uppercase text-nearblack" style={{ fontSize: 'var(--text-3xl)' }}>
          our products.
        </h2>
        <p className="text-text-secondary max-w-md mt-4 font-body leading-relaxed" style={{ fontSize: 'var(--text-lg)' }}>
          each one built to solve something real. no filler.
        </p>
      </div>

      <div className="products-grid grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* VARUNASTRA CARD */}
        <article className="product-card group relative bg-tangerine border-4 border-nearblack p-8 md:p-10 flex flex-col justify-between min-h-[400px] shadow-neo transition-all duration-300 hover:shadow-neo-lg hover:-translate-x-1 hover:-translate-y-1 active:shadow-neo-press active:translate-x-1 active:translate-y-1 will-change-transform">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
              <span className="bg-nearblack text-rosewater font-mono text-xs font-bold px-3 py-1 flex items-center">
                PRODUCT 01
              </span>
              <span className="bg-golden text-nearblack font-mono text-xs font-bold px-3 py-1 border-2 border-nearblack flex items-center gap-1.5">
                <Zap size={14} fill="currentColor" /> Waitlist Open
              </span>
            </div>

            <h3 className="font-display font-black uppercase text-4xl md:text-5xl text-white mb-2 leading-none tracking-tight">
              VARUNASTRA
            </h3>
            <p className="font-body italic text-white/90 font-medium mb-6">
              Named after India&apos;s autonomous heavyweight torpedo.
            </p>
            <p className="font-body text-white/80 leading-relaxed max-w-sm">
              Autonomous, precise, unstoppable. Varunastra is an AI-powered intelligence system built for teams who need answers fast and pipelines that don&apos;t break.
            </p>
          </div>

          <MagnetButton 
            onClick={() => scrollTo('waitlist-bottom')}
            variant="ghost" 
            className="self-start mt-10 bg-white border-4 border-nearblack text-nearblack font-bold uppercase tracking-widest px-8 py-4 shadow-neo group-hover:bg-rosewater"
          >
            Join Waitlist →
          </MagnetButton>
        </article>

        {/* COMING SOON CARD */}
        <article className="product-card group relative bg-golden border-4 border-nearblack p-8 md:p-10 flex flex-col items-center justify-center text-center shadow-neo will-change-transform">
          <span className="absolute top-8 left-8 bg-nearblack text-golden font-mono text-xs font-bold px-3 py-1 flex items-center">
             PRODUCT 02
          </span>
          <span className="absolute top-8 right-8 bg-nearblack text-golden font-mono text-xs font-bold px-3 py-1 border-2 border-nearblack flex items-center gap-1.5">
             <Circle size={10} fill="currentColor" /> Building
          </span>

          <div className="mb-8 opacity-40 select-none animate-bounce" style={{ animationDuration: '3s' }}>
            <Lock size={64} strokeWidth={2.5} />
          </div>
          
          <h3 className="font-heading font-black uppercase text-2xl md:text-3xl text-nearblack mb-4">
            something&apos;s cooking.
          </h3>
          <p className="font-body text-text-secondary max-w-xs uppercase font-bold tracking-tighter">
            stay close. we build fast.
          </p>
        </article>
      </div>
    </section>
  );
}
