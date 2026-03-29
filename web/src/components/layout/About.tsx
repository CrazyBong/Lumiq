'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { FastForward, Target, Cpu, Globe, Users } from 'lucide-react';

const stickers = [
  { text: 'ships fast', icon: FastForward, bg: '#EE6A43', color: '#FFFDF9', rotation: '-6deg', dur: 2.8 },
  { text: 'no fluff',   icon: Target,      bg: '#FBCB77', color: '#1a1a1a', rotation: '4deg',  dur: 3.2 },
  { text: 'AI-native',  icon: Cpu,         bg: '#9E122C', color: '#FFFDF9', rotation: '-3deg', dur: 2.5 },
  { text: 'made in India', icon: Globe,    bg: '#F99D90', color: '#1a1a1a', rotation: '7deg',  dur: 3.5 },
  { text: 'two founders', icon: Users,     bg: '#FCECDF', color: '#1a1a1a', border: true, rotation: '-5deg', dur: 2.9 },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickersRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      gsap.from('.about-content > *', {
        y: 40, opacity: 0, duration: 0.7, 
        stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-content', start: 'top 80%' }
      });

      // Sticker drag-in and float
      stickersRef.current.forEach((el, i) => {
        if (!el) return;
        const s = stickers[i];
        
        gsap.from(el, {
          scale: 0, opacity: 0, rotation: gsap.utils.random(-25, 25),
          duration: 0.8, delay: 0.1 * i, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: el, start: 'top 90%' }
        });

        gsap.to(el, {
          y: '-=15',
          rotation: `+=${parseFloat(s.rotation) * 0.5}`,
          duration: s.dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.2
        });
      });

      // Background shapes motion
      gsap.to('.about-shape', {
        rotate: '+=360',
        duration: 20,
        repeat: -1,
        ease: 'none',
        stagger: 0.5
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="relative py-16 md:py-32 px-5 md:px-10 lg:px-20 max-w-7xl mx-auto border-t-4 border-nearblack bg-rosewater overflow-hidden">
      
      {/* Decorative Background Elements to fill empty space */}
      <div className="absolute top-[10%] left-[45%] w-32 h-32 border-2 border-nearblack/5 rounded-full about-shape pointer-events-none hidden lg:block" />
      <div className="absolute bottom-[20%] right-[40%] w-48 h-48 border-2 border-nearblack/5 about-shape pointer-events-none hidden lg:block" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-12 items-center">
        
        {/* LEFT COLUMN: Content */}
        <div className="about-content space-y-10 lg:pr-12">
           <div>
             <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-accent block mb-4">
               THE PEOPLE BEHIND THIS
             </span>
             <h2 className="font-display font-extrabold uppercase text-nearblack leading-[0.95]" style={{ fontSize: 'var(--text-3xl)' }}>
                built  by  two  people <br className="hidden md:block" />
                with  a  lot  of <br className="hidden md:block" />
                tabs  open.
             </h2>
           </div>

           <div className="space-y-6 text-text-secondary font-body leading-relaxed max-w-xl" style={{ fontSize: 'var(--text-lg)' }}>
              <p>
                Lumiq is not a big company. It&apos;s a lab. Two founders, a few strong opinions, and a firm belief that software should feel alive.
              </p>
              <p>
                We name our products after legends - Varunastra, named after Varuna&apos;s weapon from the deep - because what we build should be that precise, that relentless.
              </p>
              <p>
                More products are coming. We build until something works, then we ship it. That&apos;s the whole plan.
              </p>
           </div>

           {/* Socials as bold buttons */}
           <div className="flex flex-wrap gap-4 pt-4">
              {['GitHub', 'Twitter / X', 'LinkedIn'].map((link) => (
                <button 
                  key={link}
                  className="px-6 py-2 border-2 border-nearblack bg-white shadow-neo-sm font-heading font-bold uppercase text-sm hover:bg-surface-2 hover:shadow-neo active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
                >
                  {link}
                </button>
              ))}
           </div>
        </div>

        {/* RIGHT COLUMN: Asymmetric badges (Filling space density) */}
        <div className="relative min-h-[450px] flex items-center justify-center lg:h-full">
           <div className="flex flex-wrap gap-4 items-center justify-center max-w-lg lg:grid lg:grid-cols-2 lg:gap-6 lg:place-items-center">
              {stickers.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    ref={(el) => { stickersRef.current[i] = el; }}
                    className={`flex items-center gap-3 p-4 border-3 border-nearblack shadow-neo font-mono text-sm md:text-base font-bold uppercase tracking-wider select-none will-change-transform ${
                      i === 4 ? 'lg:col-span-2' : ''
                    }`}
                    style={{ 
                      backgroundColor: s.bg, 
                      color: s.color, 
                      transform: `rotate(${s.rotation})`,
                    }}
                  >
                    <Icon size={20} className="shrink-0" />
                    <span>{s.text}</span>
                  </div>
                );
              })}
           </div>
        </div>

      </div>
    </section>
  );
}
