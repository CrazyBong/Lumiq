'use client'; // Error components must be Client Components

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-nearblack flex flex-col items-center justify-center p-5 font-mono text-center">
      <h2 className="text-3xl md:text-5xl font-extrabold text-crimson mb-6 uppercase tracking-tight">Something went wrong!</h2>
      <p className="text-white/70 mb-8 max-w-md">An unexpected error occurred while processing your request. Our team has been notified.</p>
      <button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
        className="px-8 py-3 bg-rosewater text-nearblack font-bold uppercase tracking-widest border-4 border-nearblack shadow-neo hover:translate-y-1 hover:shadow-none transition-all"
      >
        Try again
      </button>
    </div>
  );
}
