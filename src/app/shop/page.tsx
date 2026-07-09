'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Heart, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { bestSellingBouquets, categories } from '@/lib/data';

const sortOptions = [
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rating', value: 'rating' },
  { label: 'Best Sellers', value: 'popular' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search);
    }
    return new URLSearchParams();
  });
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...bestSellingBouquets];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary">Shop Bouquets</h1>
            <p className="text-text-muted mt-1">{filteredProducts.length} beautiful arrangements</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-primary-200 text-sm text-text-secondary hover:bg-primary-50 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-4 py-2 pr-8 rounded-full border border-primary-200 text-sm text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-primary-300 cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted pointer-events-none" />
            </div>
          </div>
        </motion.div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 shrink-0 ${mobileFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white rounded-2xl p-6 border border-primary-100/50 sticky top-28 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-text-primary">Filters</h3>
                <button onClick={() => { setSelectedCategory('all'); setPriceRange([0, 200]); }} className="text-xs text-primary-500 hover:text-primary-600 cursor-pointer">Reset</button>
              </div>

              {/* Category */}
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-3">Category</h4>
                <div className="space-y-2">
                  <button onClick={() => setSelectedCategory('all')} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${selectedCategory === 'all' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-text-secondary hover:bg-primary-50/50'}`}>
                    All Bouquets
                  </button>
                  {categories.map((cat) => (
                    <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${selectedCategory === cat.id ? 'bg-primary-50 text-primary-600 font-medium' : 'text-text-secondary hover:bg-primary-50/50'}`}>
                      <span className="mr-2">{cat.icon}</span> {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-3">Price Range</h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={200}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-primary-500"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">${priceRange[0]}</span>
                    <span className="text-text-primary font-medium">${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-text-muted mb-4">No bouquets match your filters.</p>
                <button onClick={() => { setSelectedCategory('all'); setPriceRange([0, 200]); }} className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-medium cursor-pointer">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <Link href={`/products/${product.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-primary-100/50 hover:shadow-xl transition-all duration-300">
                      <div className="relative aspect-square overflow-hidden bg-primary-50/50">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        {product.originalPrice && (
                          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary-500/90 text-white text-xs font-semibold">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors"><Heart className="w-4 h-4" /></div>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-text-muted uppercase tracking-wider mb-1">{product.category}</p>
                        <h3 className="font-heading text-base font-semibold text-text-primary mb-1 group-hover:text-primary-500 transition-colors">{product.name}</h3>
                        <div className="flex items-center gap-1 mb-2">
                          {Array.from({ length: 5 }).map((_, s) => <Star key={s} className={`w-3 h-3 ${s < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />)}
                          <span className="text-xs text-text-muted ml-1">({product.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-primary-500">${product.price.toFixed(2)}</span>
                          {product.originalPrice && <span className="text-sm text-text-muted line-through">${product.originalPrice.toFixed(2)}</span>}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}