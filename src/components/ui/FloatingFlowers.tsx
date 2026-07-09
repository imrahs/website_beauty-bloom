'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const flowerEmojis = ['🌸', '🌺', '🌷', '🌹', '🌻', '🌼', '💐', '🪷'];

interface Flower {
  id: number;
  emoji: string;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

export default function FloatingFlowers() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [screenHeight, setScreenHeight] = useState(900);

  useEffect(() => {
    setScreenHeight(window.innerHeight);
    const items: Flower[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      emoji: flowerEmojis[i % flowerEmojis.length],
      x: Math.random() * 100,
      size: 16 + Math.random() * 20,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 10,
    }));
    setFlowers(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence>
        {flowers.map((flower) => (
          <motion.div
            key={flower.id}
            className="absolute"
            style={{
              left: `${flower.x}%`,
              bottom: '-5%',
              fontSize: `${flower.size}px`,
            }}
            animate={{
              y: [0, -(screenHeight + 100)],
              rotate: [0, 10, -10, 5, 0],
              opacity: [0, 0.6, 0.8, 0.4, 0],
            }}
            transition={{
              duration: flower.duration,
              delay: flower.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {flower.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}