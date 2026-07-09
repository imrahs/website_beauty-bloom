'use client';

import { motion } from 'framer-motion';
import ProductCard from '@/components/sections/ProductCard';
import { bestSellingBouquets } from '@/lib/data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

export default function BestSellers() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fdf8f6] to-[#faf5f0] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-widest uppercase text-primary-400">
            Best Sellers
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Most Loved Bouquets
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-gray-500">
            Our customers&apos; favorites — each handpicked and arranged with love.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {bestSellingBouquets.map((product, i) => (
            <motion.div key={product.id} variants={containerVariants}>
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}