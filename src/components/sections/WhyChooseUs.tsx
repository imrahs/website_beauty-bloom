'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { whyChooseUs } from '@/lib/data';
import AnimatedCard from '@/components/ui/AnimatedCard';
import {
  Flower2,
  Recycle,
  Truck,
  UserCheck,
  ShieldCheck,
  Headphones,
} from 'lucide-react';
import { useEffect, useState, useRef, type ElementType } from 'react';

const iconMap: Record<string, ElementType> = {
  Flower2,
  Recycle,
  Truck,
  UserCheck,
  ShieldCheck,
  Headphones,
};

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = target;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 16);
    let current = 0;
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-3xl font-bold text-primary-500">
      {count}
      {suffix}
    </span>
  );
}

const featuresWithCounters = [
  { ...whyChooseUs[0], counter: 500, suffix: '+' },
  { ...whyChooseUs[1], counter: 100, suffix: '%' },
  { ...whyChooseUs[2], counter: 99, suffix: '%' },
  { ...whyChooseUs[3], counter: 10, suffix: '+ yrs' },
  { ...whyChooseUs[4], counter: 100, suffix: '%' },
  { ...whyChooseUs[5], counter: 24, suffix: '/7' },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-widest uppercase text-primary-400">
            Why Choose Us
          </span>
          <h2
            className="text-4xl font-bold text-gray-800 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Crafted With Excellence
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {containerWithCounters.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <AnimatedCard key={item.title} glass delay={i * 0.1}>
                <div className="flex flex-col items-center text-center">
                  {Icon && (
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-primary-50">
                      <Icon className="text-primary-400" size={26} />
                    </div>
                  )}
                  <AnimatedCounter target={item.counter} suffix={item.suffix} />
                  <h3 className="mt-2 text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const containerWithCounters = whyChooseUs.map((item, i) => ({
  ...item,
  counter: [500, 100, 99, 10, 100, 24][i],
  suffix: ['+', '%', '%', '+ yrs', '%', '/7'][i],
}));