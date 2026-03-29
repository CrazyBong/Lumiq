'use client';

import { useState } from 'react';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnetButton } from '@/components/ui/MagnetButton';
import { Check, Mail, Loader2, AlertCircle } from 'lucide-react';

const emailSchema = z.string().email('Please use a valid email address.');

interface WaitlistFormProps {
  inverted?: boolean;
}

export function WaitlistForm({ inverted = false }: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setStatus('error');
      setErrorMessage(result.error.issues[0].message);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: result.data }),
      });

      const data = await res.json();

      if (res.status === 429) {
        throw new Error('Too many requests — try again later.');
      }

      if (!res.ok) {
        throw new Error(data.error?.message || 'Something went wrong');
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong, please try again.');
    }
  };

  const inputClasses = inverted 
    ? "bg-nearblack/20 text-rosewater border-rosewater focus:bg-rosewater/10 placeholder:text-rosewater/40 shadow-rosewater"
    : "neo-input";

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`w-full py-5 px-6 border-4 border-nearblack text-center font-heading font-bold uppercase shadow-neo flex items-center justify-center gap-3 ${
              inverted ? 'bg-golden text-nearblack' : 'bg-golden text-nearblack'
            }`}
          >
            <Check size={24} strokeWidth={3} />
            <span className="tracking-tight">you&apos;re in. check your inbox.</span>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col sm:flex-row items-stretch gap-4 sm:gap-0"
          >
            <div className="relative flex-1">
              <input
                type="email"
                placeholder="your@email.com"
                required
                disabled={status === 'loading'}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                className={`${inputClasses} ${
                  status === 'error' ? 'border-crimson shadow-neo-sm ring-2 ring-crimson/20' : ''
                } rounded-none sm:rounded-l sm:h-[60px] pl-12 transition-all`}
                style={inverted && status !== 'error' ? { borderRightWidth: '3px' } : {}}
                aria-label="Email address"
              />
              <Mail 
                className={`absolute left-4 top-1/2 -translate-y-1/2 opacity-40 z-10 ${
                  inverted ? 'text-rosewater' : 'text-nearblack'
                }`} 
                size={20} 
              />
            </div>
            <MagnetButton
              type="submit"
              disabled={status === 'loading'}
              variant="primary"
              className={`w-full sm:w-auto px-8 py-3.5 sm:py-0 sm:h-[60px] rounded-none sm:rounded-r border-t-0 sm:border-y-3 sm:border-r-3 text-lg whitespace-nowrap ${
                 inverted ? 'border-rosewater shadow-[4px_4px_0_#FCECDF]' : 'border-nearblack'
              }`}
            >
              {status === 'loading' ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                'JOIN WAITLIST'
              )}
            </MagnetButton>
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-4 text-center font-heading text-sm font-bold uppercase tracking-tight flex items-center justify-center gap-2 ${
              inverted ? 'text-surface-2' : 'text-crimson'
            }`}
          >
            <AlertCircle size={16} />
            {errorMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
