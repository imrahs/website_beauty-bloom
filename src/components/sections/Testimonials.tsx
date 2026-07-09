'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviews } from '@/lib/data';
import { Star, ChevronLeft, ChevronRight, MessageCircle, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= reviews.length - 1 ? 0 : prev + 1));
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? reviews.length - 1 : prev - 1));
  }, []);

  // Auto-play
  if (!isPaused) {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
  } else {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  const review = reviews[current];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#fdf8f6] to-white py-24"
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
            Testimonials
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="relative rounded-3xl bg-white/70 backdrop-blur-xl border border-primary-100/30 p-8 shadow-xl shadow-primary-100/20 md:p-12"
            >
              <MessageCircle
                size={40}
                className="absolute top-6 left-6 text-primary-200/50"
              />
              <div className="flex flex-col items-center text-center">
                <motion.img
                  src={review.avatar}
                  alt={review.name}
                  className="mb-4 h-20 w-20 rounded-full border-2 border-primary-200 object-cover shadow-md"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                />
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-lg font-semibold text-gray-800">
                    {review.name}
                  </span>
                  <CheckCircle size={18} className="text-green-500" />
                </div>
                <div className="mb-4 flex justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-200'
                      }
                    />
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-gray-600 md:text-xl">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-4 text-xs text-gray-400">{review.date}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="rounded-full bg-white p-3 shadow-md transition-colors hover:bg-primary-50"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </motion.button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-primary-400'
                      : 'w-2 bg-primary-200'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="rounded-full bg-white p-3 shadow-md transition-colors hover:bg-primary-50"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}