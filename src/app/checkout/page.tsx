'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle, CreditCard, ShieldCheck, Truck, Lock, ChevronLeft } from 'lucide-react';
import { bestSellingBouquets } from '@/lib/data';

const shippingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(5, 'Valid ZIP code is required'),
});

type ShippingForm = z.infer<typeof shippingSchema>;

const steps = ['Cart', 'Shipping', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingForm>({
    resolver: zodResolver(shippingSchema),
  });

  const cartItems = bestSellingBouquets.slice(0, 3);
  const subtotal = cartItems.reduce((s, p) => s + p.price, 0);
  const total = subtotal >= 50 ? subtotal : subtotal + 9.99;

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    setTimeout(() => {
      setIsPlacingOrder(false);
      setOrderPlaced(true);
      setCurrentStep(3);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-lg mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-3">Order Confirmed! 💐</h1>
          <p className="text-text-secondary mb-2">Thank you for your order. Your bouquet is being prepared with love.</p>
          <p className="text-sm text-text-muted mb-8">Order #BP-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
          <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium shadow-lg hover:shadow-xl transition-all">
            Continue Shopping <ChevronLeft className="w-4 h-4 rotate-180" />
          </Link>
        </motion.div>
      </div>
    );
  }

  const onShippingSubmit = () => {
    setCurrentStep(2);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-8">Checkout</h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-between max-w-xl mx-auto">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    i <= currentStep ? 'bg-primary-500 text-white' : 'bg-primary-100 text-text-muted'
                  }`}>
                    {i < currentStep ? <CheckCircle className="w-5 h-5" /> : i + 1}
                  </div>
                  <span className={`text-xs mt-1 ${i <= currentStep ? 'text-primary-500 font-medium' : 'text-text-muted'}`}>{step}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-12 sm:w-20 h-0.5 mx-2 transition-colors duration-300 ${i < currentStep ? 'bg-primary-400' : 'bg-primary-100'}`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <form onSubmit={handleSubmit(onShippingSubmit)} className="grid lg:grid-cols-5 gap-10">
                <div className="lg:col-span-3">
                  <div className="bg-white rounded-2xl p-6 border border-primary-100/50">
                    <h2 className="font-heading text-xl font-bold text-text-primary mb-6">Shipping Information</h2>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">First Name</label>
                        <input {...register('firstName')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.firstName && <p className="text-xs text-primary-500 mt-1">{errors.firstName.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">Last Name</label>
                        <input {...register('lastName')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.lastName && <p className="text-xs text-primary-500 mt-1">{errors.lastName.message}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                        <input type="email" {...register('email')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.email && <p className="text-xs text-primary-500 mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">Phone</label>
                        <input type="tel" {...register('phone')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.phone && <p className="text-xs text-primary-500 mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-text-primary mb-1.5">Address</label>
                      <input {...register('address')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                      {errors.address && <p className="text-xs text-primary-500 mt-1">{errors.address.message}</p>}
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">City</label>
                        <input {...register('city')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.city && <p className="text-xs text-primary-500 mt-1">{errors.city.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">State</label>
                        <input {...register('state')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.state && <p className="text-xs text-primary-500 mt-1">{errors.state.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1.5">ZIP Code</label>
                        <input {...register('zipCode')} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        {errors.zipCode && <p className="text-xs text-primary-500 mt-1">{errors.zipCode.message}</p>}
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="mt-6 w-full h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                    Continue to Payment <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl p-6 border border-primary-100/50 sticky top-28">
                    <h3 className="font-heading text-lg font-bold text-text-primary mb-4">Order Summary</h3>
                    <div className="space-y-3 mb-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-primary-50 shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">{item.name}</p>
                            <p className="text-xs text-text-muted">Qty: 1</p>
                          </div>
                          <span className="text-sm font-semibold text-text-primary">${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-primary-100 pt-4 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-text-secondary">Subtotal</span><span className="font-medium">${subtotal.toFixed(2)}</span></div>
                      <div className="flex justify-between"><span className="text-text-secondary">Delivery</span><span className={subtotal >= 50 ? 'text-green-600' : ''}>{subtotal >= 50 ? 'Free' : '$9.99'}</span></div>
                      <div className="flex justify-between font-bold text-base pt-2 border-t border-primary-100"><span>Total</span><span className="text-primary-500">${total.toFixed(2)}</span></div>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="grid lg:grid-cols-5 gap-10">
                <div className="lg:col-span-3">
                  <div className="bg-white rounded-2xl p-6 border border-primary-100/50">
                    <h2 className="font-heading text-xl font-bold text-text-primary mb-6">Payment Method</h2>
                    <div className="space-y-3 mb-8">
                      {[
                        { id: 'credit-card', label: 'Credit Card', icon: <CreditCard className="w-5 h-5" /> },
                        { id: 'paypal', label: 'PayPal', icon: <span className="text-lg font-bold text-blue-600">P</span> },
                        { id: 'apple-pay', label: 'Apple Pay', icon: <span className="text-lg font-bold"></span> },
                      ].map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                            paymentMethod === method.id ? 'border-primary-400 bg-primary-50' : 'border-primary-100 hover:border-primary-200'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-primary-500' : 'border-gray-300'}`}>
                            {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />}
                          </div>
                          {method.icon}
                          <span className="text-sm font-medium text-text-primary">{method.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'credit-card' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1.5">Card Number</label>
                          <input placeholder="4242 4242 4242 4242" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">Expiry</label>
                            <input placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">CVC</label>
                            <input placeholder="123" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm bg-white" />
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handlePlaceOrder}
                      disabled={isPlacingOrder}
                      className="mt-6 w-full h-12 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-60 cursor-pointer"
                    >
                      {isPlacingOrder ? (
                        <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Placing Order...</span>
                      ) : (
                        <span className="flex items-center gap-2"><Lock className="w-4 h-4" /> Place Order — ${total.toFixed(2)}</span>
                      )}
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl p-6 border border-primary-100/50 sticky top-28">
                    <h3 className="font-heading text-lg font-bold text-text-primary mb-4">Trust & Safety</h3>
                    <div className="space-y-4 text-sm">
                      <div className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /><div><p className="font-medium text-text-primary">Secure Payment</p><p className="text-text-muted text-xs">256-bit SSL encrypted checkout</p></div></div>
                      <div className="flex items-start gap-3"><Truck className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" /><div><p className="font-medium text-text-primary">Free Delivery</p><p className="text-text-muted text-xs">On orders over $50</p></div></div>
                      <div className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" /><div><p className="font-medium text-text-primary">Freshness Guarantee</p><p className="text-text-muted text-xs">100% satisfaction or replacement</p></div></div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-primary-100 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-text-secondary">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                      <div className="flex justify-between"><span className="text-text-secondary">Delivery</span><span className={subtotal >= 50 ? 'text-green-600' : ''}>{subtotal >= 50 ? 'Free' : '$9.99'}</span></div>
                      <div className="flex justify-between font-bold text-base pt-2 border-t border-primary-100"><span>Total</span><span className="text-primary-500">${total.toFixed(2)}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}