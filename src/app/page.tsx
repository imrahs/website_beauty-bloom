'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles, Star, Truck, Flower2, Recycle, UserCheck, Headphones, ShieldCheck, Heart, Send } from 'lucide-react';
import { categories, bestSellingBouquets, whyChooseUs, reviews, instagramPosts } from '@/lib/data';
import { useState } from 'react';
import type { WhyChooseItem } from '@/lib/types';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 },
};

const iconMap: Record<string, React.ReactNode> = {
  Flower2: <Flower2 className="w-6 h-6" />,
  Recycle: <Recycle className="w-6 h-6" />,
  Truck: <Truck className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Headphones: <Headphones className="w-6 h-6" />,
};

export default function HomePage() {
  const [email, setEmail] = useState('');

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-warm-white to-secondary-50 -z-10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-200/30 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> Fresh Daily from Local Farms
              </motion.div>
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-6">
                Blooms That<span className="text-gradient block mt-2">Speak Louder</span>Than Words
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8 max-w-lg">Handcrafted luxury bouquets for life&apos;s most precious moments. Every petal, every stem — curated with love.</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium shadow-lg shadow-primary-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                  Explore Bouquets <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/categories" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary-200 text-primary-600 font-medium hover:bg-primary-50 transition-all duration-300">
                  View Categories
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-primary-100/50">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-600">{i}</div>)}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-primary-500 flex items-center justify-center text-xs font-bold text-white">2k+</div>
                </div>
                <div>
                  <div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-sm text-text-muted">Rated 4.9 by 2,000+ happy customers</p>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-primary-200/30">
                <img src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&q=90" alt="Luxury bouquet" className="w-full h-full object-cover" />
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.5 }} className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center"><Truck className="w-6 h-6 text-primary-500" /></div>
                <div><p className="font-semibold text-sm text-text-primary">Free Delivery</p><p className="text-xs text-text-muted">On orders over $50</p></div>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 0.5 }} className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4">
                <p className="text-2xl font-bold text-primary-500">25% OFF</p><p className="text-xs text-text-muted">First order</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3 block">Categories</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">Shop by Occasion</h2>
            <p className="text-text-secondary max-w-xl mx-auto">Find the perfect arrangement for every moment that matters</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((cat, i) => (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                <Link href={`/shop?category=${cat.id}`} className="group block bg-white rounded-2xl p-6 border border-primary-100/50 hover:border-primary-200 hover:shadow-lg transition-all duration-300">
                  <div className="text-4xl mb-4">{cat.icon}</div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-1 group-hover:text-primary-500 transition-colors">{cat.name}</h3>
                  <p className="text-sm text-text-muted">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4" {...fadeUp}>
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Best Sellers</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary">Most Loved Bouquets</h2>
            </div>
            <Link href="/shop" className="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors group">
              View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellingBouquets.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <Link href={`/products/${product.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-primary-100/50 hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden bg-primary-50/50">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {product.originalPrice && <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary-500/90 text-white text-xs font-semibold">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>}
                    {product.tags.includes('best-seller') && <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-yellow-400/90 text-white text-xs font-semibold">Best Seller</span>}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors"><Heart className="w-4 h-4" /></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-1 mb-1">
                      {Array.from({ length: 5 }).map((_, s) => <Star key={s} className={`w-3.5 h-3.5 ${s < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />)}
                      <span className="text-xs text-text-muted ml-1">({product.reviewCount})</span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-text-primary mb-1 group-hover:text-primary-500 transition-colors">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary-500">${product.price.toFixed(2)}</span>
                      {product.originalPrice && <span className="text-sm text-text-muted line-through">${product.originalPrice.toFixed(2)}</span>}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Why Beauty Pot</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">Crafted with Care</h2>
            <p className="text-text-secondary max-w-xl mx-auto">We pour our heart into every bouquet, from farm to your doorstep</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item: WhyChooseItem, i: number) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="group bg-white rounded-2xl p-6 border border-primary-100/50 hover:border-primary-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  {iconMap[item.icon] || <Flower2 className="w-6 h-6" />}
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal */}
      <section className="py-24 bg-gradient-to-br from-primary-900/5 via-warm-white to-secondary-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Seasonal Collection</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">Summer&apos;s Finest Blooms</h2>
              <p className="text-text-secondary mb-8 leading-relaxed">Our summer collection features the season&apos;s most vibrant and fragrant flowers — handpicked at dawn, arranged with artistry.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-primary-100"><div className="w-2 h-2 rounded-full bg-primary-400" /><span className="text-sm text-text-secondary">Sunflowers</span></div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-primary-100"><div className="w-2 h-2 rounded-full bg-primary-400" /><span className="text-sm text-text-secondary">Peonies</span></div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-primary-100"><div className="w-2 h-2 rounded-full bg-yellow-400" /><span className="text-sm text-text-secondary">Dahlias</span></div>
              </div>
              <Link href="/shop?category=congratulations" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                Shop Seasonal <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"><img src="https://images.unsplash.com/photo-1567696153797-53d0e6c95964?w=800&q=90" alt="Seasonal" className="w-full h-full object-cover" /></div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-5 border border-primary-100">
                <p className="text-3xl font-bold text-primary-500">20% OFF</p><p className="text-xs text-text-muted">on seasonal collection</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bouquet Builder */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10"><div className="absolute top-10 left-10 text-6xl">🌸</div><div className="absolute bottom-10 right-10 text-6xl">🌺</div><div className="absolute top-1/2 left-1/4 text-4xl">🌷</div></div>
            <motion.div className="relative z-10 max-w-2xl mx-auto" {...fadeUp}>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary-200 mb-2 block">Bouquet Builder</span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Create Your Own Bouquet</h2>
              <p className="text-primary-100 mb-8 leading-relaxed max-w-lg mx-auto">Can&apos;t decide? Mix and match your favorite blooms to create a one-of-a-kind arrangement that&apos;s truly you.</p>
              <Link href="/bouquet-builder" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary-600 font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                Start Building <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-transparent via-secondary-50/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Testimonials</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">What Our Customers Say</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((review, i) => (
              <motion.div key={review.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-white rounded-2xl p-6 border border-primary-100/50 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-sm text-text-primary">{review.name}</h4>
                    <div className="flex items-center gap-0.5">{Array.from({ length: 5 }).map((_, s) => <Star key={s} className={`w-3 h-3 ${s < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />)}</div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Instagram</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-2">#BloomAndPetal</h2>
            <p className="text-text-secondary">Follow us on Instagram for daily floral inspiration</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {instagramPosts.slice(0, 8).map((post, i) => (
              <motion.a key={post.id} href="#" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }} className="group relative aspect-square rounded-xl overflow-hidden">
                <img src={post.image} alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-2 text-white"><Heart className="w-5 h-5 fill-white" /><span className="font-semibold">{post.likes.toLocaleString()}</span></div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gradient-to-b from-transparent via-primary-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-2xl mx-auto text-center" {...fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block">Stay Connected</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">Get 15% Off Your First Order</h2>
            <p className="text-text-secondary mb-8">Subscribe to receive exclusive offers, floral care tips, and early access to new collections.</p>
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 px-6 py-4 rounded-full border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent bg-white text-sm" />
              <button type="submit" className="px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                Subscribe <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}