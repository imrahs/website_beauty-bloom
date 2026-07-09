'use client';

import { motion } from 'framer-motion';
import { instagramPosts } from '@/lib/data';
import { Camera, Heart } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function InstagramGallery() {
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
            Follow Us
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            @BloomAndPetal
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-gray-500">
            Follow us on Instagram for daily floral inspiration and behind-the-scenes content.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {instagramPosts.map((post, i) => (
            <motion.a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 7 ? 'row-span-2' : ''
              }`}
              style={{ minHeight: i === 0 || i === 7 ? '320px' : '150px' }}
            >
              <img
                src={post.image}
                alt={`Instagram post ${post.id}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
                <div className="flex items-center gap-2 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Camera size={24} />
                  <Heart size={18} className="fill-red-500 text-red-500" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}