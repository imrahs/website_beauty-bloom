'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, ShoppingBag, Minus, Plus, ShieldCheck, Truck, ChevronRight, Clock, Sparkles } from 'lucide-react';
import { bestSellingBouquets, reviews } from '@/lib/data';

const colorVariants = [
  { name: 'Blush Pink', value: '#f9a8d4' },
  { name: 'Pure White', value: '#fefcf3' },
  { name: 'Rose Red', value: '#e11d48' },
  { name: 'Lavender', value: '#c4b5fd' },
  { name: 'Sunset Orange', value: '#fb923c' },
];

const deliveryEstimates = [
  { label: 'Standard (3-5 days)', value: 'Free', badge: null },
  { label: 'Express (1-2 days)', value: '$9.99', badge: 'Popular' },
  { label: 'Same Day', value: '$14.99', badge: 'Order by 2PM' },
];

export default function ProductDetailPage() {
  const params = useParams();
  const product = bestSellingBouquets.find((p) => p.id === params.id);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold text-text-primary mb-4">Bouquet Not Found</h1>
          <p className="text-text-secondary mb-8">This bouquet seems to have wilted away...</p>
          <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium">
            Back to Shop <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = bestSellingBouquets.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm text-text-muted mb-8">
          <Link href="/" className="hover:text-primary-500">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:text-primary-500">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-text-primary">{product.name}</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-primary-50/30 group shadow-lg">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              {product.originalPrice && (
                <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-primary-500/90 text-white text-sm font-semibold">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}% Off
                </span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {[product.image, product.image, product.image, product.image].map((img, i) => (
                <div key={i} className={`aspect-square rounded-xl overflow-hidden bg-primary-50/30 cursor-pointer border-2 transition-all ${i === 0 ? 'border-primary-400' : 'border-transparent hover:border-primary-200'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-2 block capitalize">{product.category}</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={`w-5 h-5 ${s < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />
                ))}
              </div>
              <span className="text-sm text-text-muted">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-4xl font-bold text-primary-500">${product.price.toFixed(2)}</span>
              {product.originalPrice && <span className="text-xl text-text-muted line-through">${product.originalPrice.toFixed(2)}</span>}
            </div>

            <p className="text-text-secondary leading-relaxed mb-8">{product.description}</p>

            {/* Color Variants */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-primary mb-3">Color Variant</h3>
              <div className="flex gap-3">
                {colorVariants.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer ${selectedColor === i ? 'border-primary-500 scale-110 shadow-md' : 'border-gray-200 hover:border-primary-300'}`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Freshness Guarantee */}
            <div className="flex items-center gap-2 mb-6 px-4 py-3 rounded-xl bg-green-50 border border-green-100">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-700"><strong>Freshness Guarantee:</strong> 100% fresh, handpicked today. Love it or we replace it.</span>
            </div>

            {/* Delivery */}
            <div className="mb-8 p-4 rounded-xl bg-primary-50 border border-primary-100">
              <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2"><Truck className="w-4 h-4 text-primary-500" /> Delivery Options</h3>
              <div className="space-y-2">
                {deliveryEstimates.map((d) => (
                  <div key={d.label} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-text-secondary">{d.label}</span>
                      {d.badge && <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-600 text-xs font-medium">{d.badge}</span>}
                    </div>
                    <span className={`font-medium ${d.value === 'Free' ? 'text-green-600' : 'text-text-primary'}`}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border-2 border-primary-200 rounded-full overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer">
                  <Minus className="w-4 h-4 text-text-secondary" />
                </button>
                <span className="w-16 h-12 flex items-center justify-center font-semibold text-text-primary">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer">
                  <Plus className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.95 }}
                className={`flex-1 h-12 rounded-full font-medium flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${addedToCart ? 'bg-green-500 text-white' : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-200/50 hover:shadow-xl'}`}
              >
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span key="add" initial={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" /> Add to Cart — ${(product.price * quantity).toFixed(2)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-primary-100">
              <div className="flex items-center gap-1.5 text-xs text-text-muted"><ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Secure Checkout</div>
              <div className="flex items-center gap-1.5 text-xs text-text-muted"><Truck className="w-3.5 h-3.5 text-primary-500" /> Free Delivery $50+</div>
              <div className="flex items-center gap-1.5 text-xs text-text-muted"><Clock className="w-3.5 h-3.5 text-amber-500" /> 24/7 Support</div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="flex border-b border-primary-100 mb-6">
            <button onClick={() => setActiveTab('description')} className={`px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${activeTab === 'description' ? 'text-primary-500 border-b-2 border-primary-500' : 'text-text-muted hover:text-text-primary'}`}>
              Description
            </button>
            <button onClick={() => setActiveTab('reviews')} className={`px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${activeTab === 'reviews' ? 'text-primary-500 border-b-2 border-primary-500' : 'text-text-muted hover:text-text-primary'}`}>
              Reviews ({reviews.length})
            </button>
          </div>
          <AnimatePresence mode="wait">
            {activeTab === 'description' ? (
              <motion.div key="desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-3xl">
                <p className="text-text-secondary leading-relaxed mb-4">{product.description}</p>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" /> Hand-arranged by master florists</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" /> Premium, sustainably grown flowers</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" /> Eco-friendly biodegradable wrapping</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" /> Includes care guide for longer freshness</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" /> Comes with a personalized gift message</li>
                </ul>
              </motion.div>
            ) : (
              <motion.div key="reviews" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid md:grid-cols-2 gap-6 max-w-3xl">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-white rounded-xl p-5 border border-primary-100/50">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="font-semibold text-sm text-text-primary">{rev.name}</h4>
                        <div className="flex items-center gap-0.5">{Array.from({ length: 5 }).map((_, s) => <Star key={s} className={`w-3 h-3 ${s < rev.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-text-secondary">&ldquo;{rev.text}&rdquo;</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-heading text-3xl font-bold text-text-primary">You May Also Like</h2>
                <p className="text-text-muted text-sm">More from our {product.category} collection</p>
              </div>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link href={`/products/${p.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-primary-100/50 hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden bg-primary-50/50">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading text-base font-semibold text-text-primary mb-1 group-hover:text-primary-500 transition-colors">{p.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary-500">${p.price.toFixed(2)}</span>
                        {p.originalPrice && <span className="text-sm text-text-muted line-through">${p.originalPrice.toFixed(2)}</span>}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}