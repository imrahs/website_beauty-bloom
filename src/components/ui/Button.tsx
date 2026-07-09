'use client';

import { useState, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  href?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  form?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  className?: string;
}

const variants = {
  primary:
    'bg-gradient-to-r from-primary-400 to-primary-300 text-white shadow-lg shadow-primary-200/50 hover:shadow-xl hover:shadow-primary-300/50',
  secondary:
    'border-2 border-primary-300 text-primary-600 hover:bg-primary-50 hover:border-primary-400',
  ghost: 'text-gray-600 hover:bg-primary-50/50 hover:text-primary-500',
  dark: 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg',
};

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3.5 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  href,
  children,
  className,
  disabled,
  type = 'button',
  form,
  onClick,
}: ButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const idRef = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 2;
    const id = idRef.current++;
    setRipples((prev) => [...prev, { id, x, y, size }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    onClick?.(e);
  };

  const content = (
    <motion.span
      className="relative z-10 flex items-center justify-center gap-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </motion.span>
  );

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      form={form}
      onClick={handleClick}
      disabled={disabled || loading}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'relative overflow-hidden rounded-full font-medium tracking-wide transition-shadow duration-300',
        variants[variant],
        sizes[size],
        (disabled || loading) && 'cursor-not-allowed opacity-60',
        className,
      )}
    >
      {content}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              left: ripple.x - ripple.size / 2,
              top: ripple.y - ripple.size / 2,
              width: ripple.size,
              height: ripple.size,
              position: 'absolute',
              borderRadius: '50%',
              background: variant === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.4)',
              pointerEvents: 'none',
            }}
          />
        ))}
      </AnimatePresence>
    </motion.button>
  );
}