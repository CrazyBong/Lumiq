import Link from 'next/link';
import { MagnetButton } from '@/components/ui/MagnetButton';

export default function NotFound() {
  return (
    <div className="min-h-[100svh] bg-nearblack flex flex-col items-center justify-center p-5 text-center pattern-grid">
      <div className="max-w-xl mx-auto flex flex-col items-center">
        <span className="font-mono text-golden font-bold uppercase tracking-[0.2em] mb-4">Error 404</span>
        <h1 className="font-display text-4xl md:text-6xl lg:text-8xl font-black text-rosewater uppercase leading-none mb-6">
          Lost in <br className="hidden md:block" /> space.
        </h1>
        <p className="font-body text-white/70 text-lg md:text-xl mb-12 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved to another dimension.
        </p>
        
        <Link href="/">
          <MagnetButton variant="primary" className="px-10 py-4 text-lg border-2 border-nearblack bg-tangerine text-nearblack shadow-[4px_4px_0_#FCECDF]">
            RETURN HOME
          </MagnetButton>
        </Link>
      </div>
    </div>
  );
}
