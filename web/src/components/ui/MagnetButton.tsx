'use client';

import { useMagnet } from '@/hooks/useMagnet';
import { ReactNode } from 'react';

interface MagnetButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function MagnetButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  type = 'button',
  disabled = false,
}: MagnetButtonProps) {
  const magnetRef = useMagnet(0.35);

  const variantClasses = {
    primary: "bg-crimson text-white",
    secondary: "bg-tangerine text-white",
    ghost: "bg-transparent text-nearblack shadow-none border-nearblack",
  };

  return (
    <button
      ref={magnetRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`neo-btn ${variantClasses[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed grayscale' : ''
      }`}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
