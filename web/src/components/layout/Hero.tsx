'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { WaitlistForm } from '@/components/features/waitlist/WaitlistForm';
import { Marquee } from '@/components/ui/Marquee';

function CharSplit({ text, className }: { text: string; className?: string }) {
  // Split by words first to prevent bad wrapping on mobile
  const words = text.split(' ').map((word, wordIndex) => {
    const chars = word.split('').map((c, charIndex) => (
      <span key={charIndex} className="char inline-block translate-y-[1.1em] opacity-0 will-change-transform">
        {c}
      </span>
    ));

    return (
      <span key={wordIndex} className="inline-block whitespace-nowrap">
        {chars}
        {/* Add non-breaking space after each word except the last one */}
        {wordIndex < text.split(' ').length - 1 && '\u00A0'}
      </span>
    );
  });

  return <span className={className}>{words}</span>;
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-label', { 
        y: 20, 
        opacity: 0, 
        duration: 0.5, 
        delay: 0.1 
      })
      .to('.char', { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.012 
      }, '-=0.3')
      .from('.hero-subtext', { 
        y: 20, 
        opacity: 0, 
        duration: 0.6 
      }, '-=0.4')
      .from('.hero-form', { 
        y: 20, 
        opacity: 0, 
        duration: 0.5 
      }, '-=0.3');

      // Decorative shapes float
      gsap.to('.hero-shape', {
        y: '-=15',
        x: '+=10',
        duration: 'random(2, 4)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          each: 0.5,
          from: 'random'
        }
      });

      // Stickers "In Motion" - subtle float and rotate
      gsap.to('.hero-sticker', {
        y: '+=15',
        rotate: '+=8',
        duration: 'random(4, 6)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          each: 0.8,
          from: 'random'
        }
      });

      // Interactive magnets for stickers
      const stickers = document.querySelectorAll<HTMLElement>('.hero-sticker');
      stickers.forEach((sticker) => {
        sticker.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = sticker.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(sticker, {
            x: x * 0.3,
            y: y * 0.3,
            rotate: x * 0.1,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        sticker.addEventListener('mouseleave', () => {
          gsap.to(sticker, {
            x: 0,
            y: 0,
            rotate: sticker.getAttribute('data-rotate') || 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.3)'
          });
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-[100svh] flex flex-col pt-24 md:pt-40 overflow-hidden bg-rosewater sm:pb-0 pb-12">
      {/* Decorative Geometric Shapes - EXTREME corners */}
      <div className="absolute top-[2%] left-[2%] w-16 h-16 md:w-24 md:h-24 border-4 border-nearblack bg-golden shadow-neo rotate-12 hero-shape z-0" />
      <div className="absolute top-[5%] right-[2%] w-12 h-12 md:w-20 md:h-20 border-4 border-nearblack bg-coral shadow-neo -rotate-12 hero-shape z-0" />
      
      {/* New Interactive Stickers - FIXED PERIPHERY to never hide text */}
      <div 
        data-rotate="-8"
        className="hero-sticker absolute top-[15%] left-[2%] md:top-[18%] md:left-[4%] px-3 py-1.5 md:px-4 md:py-2 border-2 md:border-3 border-nearblack bg-white shadow-neo-sm font-mono text-[9px] md:text-xs font-bold uppercase -rotate-6 cursor-pointer z-20 select-none"
      >
        Mainly powered by coffee
      </div>
      <div 
        data-rotate="12"
        className="hero-sticker absolute top-[20%] right-[2%] md:top-[22%] md:right-[4%] px-3 py-1.5 md:px-4 md:py-2 border-2 md:border-3 border-nearblack bg-tangerine text-white shadow-neo-sm font-mono text-[9px] md:text-xs font-bold uppercase rotate-12 cursor-pointer z-20 select-none"
      >
        Still shipping things
      </div>
      <div 
        data-rotate="-5"
        className="hero-sticker absolute bottom-[12%] left-[2%] md:bottom-[15%] md:left-[4%] px-3 py-1.5 md:px-4 md:py-2 border-2 md:border-3 border-nearblack bg-nearblack text-rosewater shadow-neo-sm font-mono text-[9px] md:text-xs font-bold uppercase -rotate-3 cursor-pointer z-20 select-none"
      >
        Actually useful AI
      </div>
      <div 
        data-rotate="15"
        className="hero-sticker absolute bottom-[18%] right-[2%] md:bottom-[22%] md:right-[4%] px-3 py-1.5 md:px-4 md:py-2 border-2 md:border-3 border-nearblack bg-crimson text-white shadow-neo-sm font-mono text-[9px] md:text-xs font-bold uppercase rotate-6 cursor-pointer z-20 hidden md:block select-none"
      >
        Lumiq for life
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 flex flex-col items-start gap-6 md:gap-8">
        
        {/* Label */}
        <div className="hero-label inline-flex items-center gap-2 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-accent">
          <span className="w-8 h-0.5 bg-accent" />
          AI LAB ✦ INDIA
        </div>

        {/* Heading */}
        <div className="w-full">
          <h1 
            ref={headingRef}
            className="font-display font-extrabold uppercase text-nearblack leading-[1.1] sm:leading-[0.85] max-w-5xl text-balance"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            <CharSplit text="WE" /> <br />
            <CharSplit text="BUILD" className="text-crimson" /><br className="hidden sm:block" />
            <CharSplit text=" THINGS THAT" /> <br className="hidden sm:block" />
            <span className="relative inline-block whitespace-nowrap">
              <CharSplit text=" ACTUALLY WORK." />
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-1 sm:bottom-2 left-0 w-full h-1 sm:h-4 bg-crimson origin-left -z-10"
              />
            </span>
          </h1>
        </div>

        {/* Subtext */}
        <p className="hero-subtext text-text-secondary max-w-xl font-body leading-relaxed max-w-[90%] sm:max-w-xl" style={{ fontSize: 'var(--text-lg)' }}>
          Lumiq is a tiny AI lab run by two founders with too many ideas and not enough sleep. Good problems only.
        </p>

        {/* Waitlist Form */}
        <div className="hero-form w-full max-w-md mt-2 md:mt-4">
          <WaitlistForm />
        </div>
      </div>

      {/* Marquee Strips Spacer */}
      <div className="mt-auto pt-12 md:pt-20">
        <Marquee 
           text="WE BUILD THINGS THAT ACTUALLY WORK ✦ VARUNASTRA ✦ LUMIQ.AI" 
           speed={80} 
           variant="primary" 
        />
        <Marquee 
           text="NO FLUFF ✦ SHIPS FAST ✦ AI NATIVE ✦ MADE IN INDIA ✦ TWO FOUNDERS" 
           speed={120} 
           direction={-1} 
           variant="secondary" 
        />
      </div>
    </section>
  );
}
