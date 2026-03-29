'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnetButton } from '@/components/ui/MagnetButton';

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-nearblack h-16 md:h-20 flex items-center backdrop-blur-md ${
          isScrolled ? 'bg-rosewater/90 border-b-4' : 'bg-rosewater border-b-2'
        }`}
      >
        <nav className="w-full max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
          {/* Text Logo */}
          <button 
            onClick={() => scrollTo('hero')} 
            className="flex items-center focus:outline-none"
            aria-label="Lumiq Home"
          >
            <span className="text-2xl md:text-3xl font-display font-black uppercase text-nearblack tracking-tighter">LUMIQ.</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => scrollTo('products')} 
              className="text-sm font-heading font-bold uppercase tracking-wider text-text-secondary hover:text-accent transition-colors"
            >
              Products
            </button>
            <button 
              onClick={() => scrollTo('about')} 
              className="text-sm font-heading font-bold uppercase tracking-wider text-text-secondary hover:text-accent transition-colors"
            >
              About
            </button>
            
            <MagnetButton
              onClick={() => scrollTo('waitlist-bottom')}
              variant="primary"
              className="text-xs"
            >
              Join Waitlist
            </MagnetButton>
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 border-2 border-nearblack bg-surface-3 shadow-neo-sm active:shadow-neo-press active:translate-x-0.5 active:translate-y-0.5"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-nearblack origin-center transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-5 h-0.5 bg-nearblack transition-all"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-nearblack origin-center transition-all"
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[60] bg-rosewater flex flex-col items-center justify-center gap-12 md:hidden"
          >
            <button 
              onClick={() => scrollTo('products')} 
              className="text-4xl font-display font-extrabold uppercase text-nearblack hover:text-accent transition-colors"
            >
              Products
            </button>
            <button 
              onClick={() => scrollTo('about')} 
              className="text-4xl font-display font-extrabold uppercase text-nearblack hover:text-accent transition-colors"
            >
              About
            </button>
            <MagnetButton
              onClick={() => scrollTo('waitlist-bottom')}
              variant="primary"
              className="mt-4 px-12 py-5 text-xl"
            >
              Join Waitlist
            </MagnetButton>

            <button
               onClick={() => setMenuOpen(false)}
               className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border-2 border-nearblack bg-surface-2 shadow-neo text-2xl"
               aria-label="Close menu"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
