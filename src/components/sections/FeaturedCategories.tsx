'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import AnimatedCard from '@/components/ui/AnimatedCard';

const emojiToIcon = (emoji: string) => {
  return <span className="text-3xl">{emoji}</span>;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function FeaturedCategories() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-widest uppercase text-primary-400">
            Categories
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Explore Our Collection
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.id} variants={itemVariants}>
              <a href={`/shop?category=${cat.id}`}>
                <AnimatedCard
                  glass
                  delay={i * 0.05}
                  className="group cursor-pointer text-center"
                >
                  <div
                    className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${cat.color}15` }}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                  </div>
                  <h3 className="mb-1 text-lg font-semibold text-gray-800">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-gray-500">{cat.description}</p>
                </AnimatedCard>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function rgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}