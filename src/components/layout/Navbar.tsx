'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, ChevronDown, Heart, User } from 'lucide-react';
import { navigation } from '@/lib/data';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-primary-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl font-heading font-bold text-gradient">Beauty Pot</span>
            <span className="text-primary-400 text-xl">✦</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <>
                    <button className="flex items-center gap-1 py-2 text-sm font-medium text-text-secondary hover:text-primary-500 transition-colors duration-200 cursor-pointer">
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                        >
                          <div className="bg-white rounded-2xl shadow-xl border border-primary-100 overflow-hidden min-w-[200px]">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="block px-5 py-3 text-sm text-text-secondary hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="py-2 text-sm font-medium text-text-secondary hover:text-primary-500 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors text-sm font-medium cursor-pointer">
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Search</span>
            </button>
            <button className="relative p-2 text-text-secondary hover:text-primary-500 transition-colors cursor-pointer">
              <Heart className="w-5 h-5" />
            </button>
            <Link href="/cart" className="relative p-2 text-text-secondary hover:text-primary-500 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">
                3
              </span>
            </Link>
            <button className="p-2 text-text-secondary hover:text-primary-500 transition-colors hidden sm:block cursor-pointer">
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-text-secondary hover:text-primary-500 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-primary-100/50 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navigation.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-text-secondary hover:text-primary-500 hover:bg-primary-50/50 rounded-lg transition-all cursor-pointer">
                        {item.label}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <div className="ml-4 space-y-1 pb-2 border-l-2 border-primary-100">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-6 py-2.5 text-sm text-text-secondary hover:text-primary-500 hover:bg-primary-50/50 rounded-r-lg transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-4 py-3 text-sm font-medium text-text-secondary hover:text-primary-500 hover:bg-primary-50/50 rounded-lg transition-all"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}