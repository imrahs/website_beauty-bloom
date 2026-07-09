'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bestSellingBouquets } from '@/lib/data';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';

export default function SeasonalCollection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const itemsPerView = 3;
  const maxIndex = Math.max(0, bestSellingBouquets.length - itemsPerView);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-play
  if (!isPaused) {
    clearInterval(intervalRef.current!);
    intervalRef.current = setInterval(next, 4000);
  } else {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#f5f0eb] to-[#fdf8f6] py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-widest uppercase text-primary-400">
            Seasonal Collection
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Featured Arrangements
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {bestSellingBouquets
                .slice(currentIndex, currentIndex + itemsPerView)
                .map((product) => (
                  <AnimatedCard
                    key={product.id}
                    image={product.image}
                    imageAlt={product.name}
                    badge={
                      <span className="rounded-full bg-primary-500/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        Featured
                      </span>
                    }
                    glass={false}
                  >
                    <h3
                      className="text-lg font-semibold text-gray-800"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold text-primary-500">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </AnimatedCard>
                ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {currentIndex > 0 && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="absolute -left-4 top-1/2 -translate-y-1/2 hidden rounded-full bg-white/80 p-3 shadow-lg backdrop-blur-sm transition-colors hover:bg-white lg:flex"
              aria-label="Previous"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </motion.button>
          )}
          {currentIndex < maxIndex && (
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="absolute -right-4 top-1/2 -translate-y-1/2 hidden h-full rounded-full bg-white p-3 shadow-lg backdrop-blur-sm transition-colors hover:bg-white lg:flex"
              aria-label="Next"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </motion.button>
          )}
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'w-8 bg-primary-400'
                  : 'w-2 bg-primary-200'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}