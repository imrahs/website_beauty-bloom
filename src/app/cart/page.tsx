'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag, Gift, Calendar, FileText, ChevronRight, ShieldCheck, Truck } from 'lucide-react';
import { bestSellingBouquets } from '@/lib/data';
import type { CartItem } from '@/lib/types';

const sampleCartItems: CartItem[] = bestSellingBouquets.slice(0, 3).map((p) => ({ product: p, quantity: 1 }));

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(sampleCartItems);
  const [couponCode, setCouponCode] = useState('');
  const [giftMessage, setGiftMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const delivery = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal - discount + delivery;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary">Your Cart</h1>
          <p className="text-text-muted mt-1">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-8 h-8 text-primary-400" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-text-primary mb-2">Your cart is empty</h2>
            <p className="text-text-muted mb-8">It looks like you haven&apos;t added any flowers yet.</p>
            <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300">
              Explore Bouquets <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item, i) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-4 border border-primary-100/50 flex gap-4"
                  >
                    <Link href={`/products/${item.product.id}`} className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-primary-50">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Link href={`/products/${item.product.id}`} className="font-heading text-base font-semibold text-text-primary hover:text-primary-500 transition-colors">
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-text-muted capitalize">{item.product.category}</p>
                        </div>
                        <button onClick={() => removeItem(item.product.id)} className="p-1 text-text-muted hover:text-primary-500 transition-colors cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-primary-200 rounded-full overflow-hidden">
                          <button onClick={() => updateQuantity(item.product.id, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer">
                            <Minus className="w-3 h-3 text-text-secondary" />
                          </button>
                          <span className="w-10 text-center text-sm font-semibold text-text-primary">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer">
                            <Plus className="w-3 h-3 text-text-secondary" />
                          </button>
                        </div>
                        <span className="text-lg font-bold text-primary-500">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Gift Message */}
              <div className="bg-white rounded-2xl p-6 border border-primary-100/50">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary mb-3">
                  <Gift className="w-4 h-4 text-primary-500" /> Gift Message
                </h3>
                <textarea
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write a heartfelt message..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none text-sm bg-white"
                />
              </div>

              {/* Delivery Date + Order Notes */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 border border-primary-100/50">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary mb-3">
                    <Truck className="w-4 h-4 text-primary-500" /> Delivery Date
                  </h3>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white"
                  />
                </div>
                <div className="bg-white rounded-2xl p-6 border border-primary-100/50">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary mb-3">
                    <FileText className="w-4 h-4 text-primary-500" /> Order Notes
                  </h3>
                  <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Special instructions..."
                    rows={1}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none text-sm bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-2xl p-6 border border-primary-100/50 sticky top-28">
                <h3 className="font-heading text-xl font-bold text-text-primary mb-6">Order Summary</h3>

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Subtotal</span>
                    <span className="font-medium text-text-primary">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Delivery</span>
                    <span className={delivery === 0 ? 'text-green-600 font-medium' : 'text-text-primary'}>
                      {delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}
                    </span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount (10%)</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-primary-100 pt-3 flex justify-between text-base font-bold">
                    <span className="text-text-primary">Total</span>
                    <span className="text-primary-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Coupon */}
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code"
                      className="flex-1 px-4 py-2.5 rounded-full border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white"
                    />
                    <button
                      onClick={() => setCouponApplied(true)}
                      className="px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-center gap-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Secure</span>
                  <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5 text-primary-500" /> Free delivery $50+</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}