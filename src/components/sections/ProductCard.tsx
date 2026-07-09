'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { Star, Heart, Eye, ShoppingCart, Truck } from 'lucide-react';
import { useState } from 'react';
import Button from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' as const }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-md shadow-gray-100/50 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary-100/30"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden rounded-t-2xl">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.tags.includes('best-seller') && (
            <span className="rounded-full bg-primary-500 px-3 py-1 text-xs font-medium text-white shadow-sm">
              Best Seller
            </span>
          )}
          {product.tags.includes('discount') && discount > 0 && (
            <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-medium text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.tags.includes('eco-friendly') && (
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white shadow-sm">
              Eco
            </span>
          )}
        </div>

        {/* Delivery badge */}
        <div className="absolute top-3 right-3">
          <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-600 backdrop-blur-sm shadow-sm">
            <Truck size={12} className="text-sage-500" />
            Same Day
          </span>
        </div>

        {/* Action buttons overlay */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 left-3 right-3 flex justify-center gap-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-gray-700 backdrop-blur-sm shadow-lg transition-colors hover:bg-primary-500 hover:text-white"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-xs font-medium text-gray-700 backdrop-blur-sm shadow-lg transition-colors hover:bg-primary-50"
            >
              <Eye size={14} />
              Quick View
            </motion.button>
          </motion.div>
        )}

        {/* Wishlist heart */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-3 right-12 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-gray-400 backdrop-blur-sm shadow-sm transition-colors hover:bg-primary-50 hover:text-primary-500"
        >
          <Heart size={16} />
        </motion.button>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3
          className="text-lg font-semibold text-gray-800"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className={
                i < Math.floor(product.rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-200'
              }
            />
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="ml-1 text-xs font-medium text-gray-500"
          >
            ({product.reviewCount})
          </motion.span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary-500">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Mobile-friendly add to cart button (always visible on mobile, hidden on desktop where hover works) */}
        <Button
          variant="primary"
          size="sm"
          className="mt-3 w-full sm:hidden"
        >
          <ShoppingCart size={14} />
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
}