'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  image?: string;
  imageAlt?: string;
  badge?: ReactNode;
  delay?: number;
  glass?: boolean;
}

export default function AnimatedCard({
  children,
  className,
  image,
  imageAlt = '',
  badge,
  delay = 0,
  glass = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' as const }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className={cn(
        'group relative overflow-hidden rounded-2xl transition-shadow duration-300',
        glass &&
          'bg-white/60 backdrop-blur-xl border border-white/20 shadow-lg shadow-primary-100/20 hover:shadow-xl hover:shadow-primary-200/30',
        !glass && 'bg-white shadow-md hover:shadow-lg',
        className,
      )}
    >
      {badge && (
        <div className="absolute top-3 left-3 z-10">{badge}</div>
      )}
      {image && (
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
          <motion.img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
      <div className="p-5">{children}</div>
    </motion.div>
  );
}