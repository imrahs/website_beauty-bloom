'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { bestSellingBouquets } from '@/lib/data';
import Button from '@/components/ui/Button';
import {
  Flower2,
  Ribbon,
  StickyNote,
  ShoppingBag,
  ChevronLeft,
  CheckCircle,
  Gift,
  GlassWater,
} from 'lucide-react';

interface BuilderStep {
  id: number;
  title: string;
  icon: typeof Flower2;
  options: { id: string; name: string; price: number; image?: string; color?: string }[];
}

const steps: BuilderStep[] = [
  {
    id: 1,
    title: 'Choose Your Flowers',
    icon: Flower2,
    options: bestSellingBouquets.slice(0, 6).map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
    })),
  },
  {
    id: 2,
    title: 'Choose Wrapping',
    icon: Gift,
    options: [
      { id: 'kraft', name: 'Kraft Paper', price: 0 },
      { id: 'silk', name: 'Silk Wrap', price: 8.99 },
      { id: 'luxury', name: 'Luxury Box', price: 14.99 },
    ],
  },
  {
    id: 3,
    title: 'Choose Ribbon',
    icon: Ribbon,
    options: [
      { id: 'satin-rose', name: 'Satin Rose', price: 2.99, color: '#f472b6' },
      { id: 'satin-gold', name: 'Satin Gold', price: 3.99, color: '#d4a853' },
      { id: 'velvet-burgundy', name: 'Velvet Burgundy', price: 4.99, color: '#800020' },
    ],
  },
  {
    id: 4,
    title: 'Add Greeting Card',
    icon: StickyNote,
    options: [
      { id: 'none', name: 'No Card', price: 0 },
      { id: 'standard', name: 'Standard Card', price: 2.99 },
      { id: 'premium', name: 'Premium Card + Envelope', price: 5.99 },
    ],
  },
  {
    id: 5,
    title: 'Choose Vase',
    icon: GlassWater,
    options: [
      { id: 'none', name: 'No Vase', price: 0 },
      { id: 'glass', name: 'Glass Vase', price: 12.99 },
      { id: 'ceramic', name: 'Ceramic Vase', price: 19.99 },
    ],
  },
];

export default function BouquetBuilder() {
  const [activeStep, setActiveStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const currentStep = steps[activeStep];
  const totalPrice = steps.reduce((total, step) => {
    const selId = selections[step.id];
    if (selId) {
      const opt = step.options.find((o) => o.id === selId);
      if (opt) return total + opt.price;
    }
    return total;
  }, 0);

  const handleSelect = (optId: string) => {
    const stepId = currentStep.id;
    setSelected(optId);
    setSelections((prev) => ({ ...prev, [stepId]: optId }));
    if (activeStep < steps.length - 1) {
      setTimeout(() => {
        setActiveStep((prev) => prev + 1);
        setSelected(null);
      }, 400);
    }
  };

  const goToStep = (stepIndex: number) => {
    if (stepIndex <= activeStep) {
      setActiveStep(stepIndex);
    }
  };

  const isCompleted = Object.keys(selections).length === steps.length;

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
            Customize
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Design Your Bouquet
          </h2>
        </motion.div>

        {isCompleted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-lg rounded-3xl bg-gradient-to-br from-primary-50 to-primary-50 p-8 text-center shadow-xl shadow-primary-100/50"
          >
            <CheckCircle size={48} className="mx-auto mb-4 text-green-500" />
            <h3 className="text-2xl font-bold text-gray-800">Your Bouquet is Ready!</h3>
            <p className="mt-2 text-gray-500">
              Total: <span className="text-2xl font-bold text-primary-500">${totalPrice.toFixed(2)}</span>
            </p>
            <Button variant="primary" size="lg" className="mt-6">
              <ShoppingBag size={18} />
              Add to Cart
            </Button>
            <button
              onClick={() => {
                setActiveStep(0);
                setSelections({});
                setSelected(null);
              }}
              className="mt-4 block w-full text-sm text-gray-400 underline transition-colors hover:text-primary-500"
            >
              Start Over
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Steps Sidebar */}
            <div className="lg:col-span-2">
              <div className="sticky top-28 space-y-3">
                {steps.map((step, i) => {
                  const StepIcon = step.icon;
                  const isActive = i === activeStep;
                  const isDone = selections[step.id] !== undefined;
                  return (
                    <motion.button
                      key={step.id}
                      onClick={() => goToStep(i)}
                      whileHover={{ x: isDone || isActive ? 4 : 0 }}
                      className={cn(
                        'flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-300',
                        isActive &&
                          'bg-gradient-to-r from-primary-50 to-transparent border border-primary-100 shadow-sm',
                        isDone && !isActive && 'opacity-70',
                        !isDone && !isActive && 'opacity-50',
                      )}
                    >
                      <div
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition-all',
                          isDone
                            ? 'bg-green-500 text-white'
                            : isActive
                              ? 'bg-primary-400 text-white'
                              : 'bg-gray-100 text-gray-400',
                        )}
                      >
                        {isDone ? <CheckCircle size={18} /> : step.id}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase">
                          Step {step.id}
                        </p>
                        <p className="text-sm font-semibold text-gray-700">
                          {step.title}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
                {/* Live Price */}
                <div className="mt-6 rounded-2xl bg-white/80 p-4 text-center backdrop-blur-sm border border-primary-100/50 shadow-sm">
                  <p className="text-xs text-gray-400 uppercase">Estimated Total</p>
                  <p className="text-2xl font-bold text-primary-500">
                    ${totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Step Content */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease: 'easeOut' as const }}
                >
                  <div className="mb-6 flex items-center gap-3">
                    <currentStep.icon size={24} className="text-primary-400" />
                    <h3 className="text-2xl font-bold text-gray-800">
                      {currentStep.title}
                    </h3>
                  </div>

                  <div
                    className={cn(
                      'grid gap-4',
                      currentStep.options.length <= 3
                        ? 'grid-cols-1 sm:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2',
                    )}
                  >
                    {currentStep.options.map((opt) => {
                      const isSelected = selected === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          whileHover={{ scale: 1.02, y: -3 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSelect(opt.id)}
                          className={cn(
                            'relative overflow-hidden rounded-2xl border-2 p-5 text-center transition-all duration-300',
                            isSelected
                              ? 'border-primary-400 bg-primary-50/50 shadow-lg shadow-primary-100/50'
                              : 'border-gray-100 bg-white/60 hover:border-primary-200 hover:shadow-md',
                          )}
                        >
                          {opt.image && (
                            <img
                              src={opt.image}
                              alt={opt.name}
                              className="mx-auto mb-3 h-24 w-24 rounded-xl object-cover"
                            />
                          )}
                          {opt.color && (
                            <div
                              className="mx-auto mb-3 h-8 w-8 rounded-full border-2 border-white shadow-sm"
                              style={{ backgroundColor: opt.color }}
                            />
                          )}
                          <p className="font-semibold text-gray-800">{opt.name}</p>
                          <p className="text-sm text-gray-400">
                            {opt.price === 0 ? 'Free' : `+$${opt.price.toFixed(2)}`}
                          </p>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-2 right-2"
                            >
                              <CheckCircle size={20} className="text-primary-500" />
                            </motion.div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {activeStep > 0 && (
                    <div className="mt-8">
                      <Button
                        variant="ghost"
                        onClick={() => {
                          const prevStep = activeStep - 1;
                          setActiveStep(prevStep);
                          setSelected(selections[steps[prevStep].id] || null);
                        }}
                      >
                        <ChevronLeft size={16} />
                        Back
                      </Button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}