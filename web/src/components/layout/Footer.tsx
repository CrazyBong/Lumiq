'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { Coffee, ArrowUpRight, MessageSquare, Code, Users } from 'lucide-react';

export function Footer() {
  const logoRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    if (!logoRef.current) return;
    gsap.fromTo(logoRef.current, 
      { y: 0 }, 
      { y: -12, duration: 0.15, yoyo: true, repeat: 1, ease: 'back.out(2)' }
    );
  };

  return (
    <footer className="relative bg-rosewater border-t-4 border-nearblack overflow-hidden pt-16 pb-12 px-5 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Text Logo with Easter Egg */}
          <div 
             ref={logoRef}
             onClick={handleLogoClick}
             className="cursor-pointer select-none h-8 w-auto flex items-center"
          >
             <span className="text-2xl font-display font-black uppercase text-nearblack tracking-tighter">lumiq.</span>
          </div>

          <div className="flex items-center gap-2 font-body text-text-secondary text-sm md:text-base border-2 border-nearblack/10 px-4 py-2 bg-white/50 shadow-neo-sm">
            <span>built with</span>
            <Coffee size={18} className="text-accent hover:rotate-12 transition-transform" />
            <span>and too much curiosity</span>
          </div>

          <div className="flex gap-8">
            <button 
              onClick={() => scrollTo('products')}
              className="font-heading font-bold uppercase text-nearblack border-b-2 border-transparent hover:border-accent transition-all flex items-center gap-1 group"
            >
              Products <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button 
              onClick={() => scrollTo('waitlist-bottom')}
              className="font-heading font-bold uppercase text-nearblack border-b-2 border-transparent hover:border-accent transition-all flex items-center gap-1 group"
            >
              Waitlist <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <a 
              href="https://twitter.com/lumiqai" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-heading font-bold uppercase text-nearblack border-b-2 border-transparent hover:border-accent transition-all flex items-center gap-1 group"
            >
              Twitter/X <MessageSquare size={14} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t-2 border-nearblack/10 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px] md:text-xs font-bold uppercase text-text-muted">
           <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <span>© {new Date().getFullYear()} Lumiq.ai. All rights reserved.</span>
              <span className="hidden md:inline text-nearblack/20">|</span>
              <span className="text-rosewater bg-nearblack px-2 py-0.5">EST. 2026</span>
           </div>
           
           <div className="flex gap-6 items-center">
              <span className="hover:text-nearblack transition-colors cursor-not-allowed">Privacy Policy</span>
              <span className="hover:text-nearblack transition-colors cursor-not-allowed">Terms</span>
              <div className="flex gap-3 ml-4">
                <Code size={16} className="text-nearblack/40 hover:text-nearblack cursor-pointer" />
                <MessageSquare size={16} className="text-nearblack/40 hover:text-nearblack cursor-pointer" />
                <Users size={16} className="text-nearblack/40 hover:text-nearblack cursor-pointer" />
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
}
