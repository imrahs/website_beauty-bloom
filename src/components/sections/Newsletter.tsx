'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import FloatingFlowers from '@/components/ui/FloatingFlowers';
import { Mail, CheckCircle, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="relative overflow-hidden py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-primary-50 to-white" />
      <FloatingFlowers />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="mx-auto max-w-2xl rounded-3xl bg-white/70 backdrop-blur-2xl border border-white/30 p-8 text-center shadow-2xl shadow-primary-200/20 sm:p-12"
        >
          {!submitted ? (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                <Mail size={48} className="mx-auto mb-4 text-primary-400" />
              </motion.div>
              <h2
                className="mb-3 text-3xl font-bold text-gray-800 md:text-4xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Join Our Bloom Circle
              </h2>
              <p className="mb-8 text-gray-500">
                Be the first to know about new arrivals, exclusive offers, and flower care tips.
              </p>
              <form onSubmit={handleSubmit} className="mx-auto flex max-w-md gap-3">
                <div className="relative flex-1">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-full border border-primary-200 bg-white/80 py-3 pl-12 pr-4 text-sm text-gray-800 placeholder-gray-400 backdrop-blur-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-300/30"
                  />
                </div>
                <Button variant="primary" type="submit" className="flex-shrink-0">
                  Subscribe
                </Button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="py-6"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 12 }}
              >
                <CheckCircle size={64} className="mx-auto mb-4 text-green-500" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800">You&apos;re In!</h3>
              <p className="mt-2 text-gray-500">
                Welcome to the Bloom Circle. Check your inbox for a special welcome offer.
              </p>
              {/* Confetti-like sparkles */}
              <div className="mt-4 flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -30, opacity: 0 }}
                    transition={{
                      duration: 1,
                      delay: i * 0.2,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                    }}
                  >
                    <Sparkles
                      size={20}
                      className={`text-${['primary-400', 'yellow-400', 'primary-300'][i]}`}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}