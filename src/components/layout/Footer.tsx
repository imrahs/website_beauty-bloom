'use client';

import Link from 'next/link';
import { Flower2, Heart, Mail, Phone, MapPin, Globe, MessageCircle, AtSign } from 'lucide-react';
import { footerLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary-900/95 to-primary-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Flower2 className="w-6 h-6 text-primary-300" />
              <span className="text-2xl font-heading font-bold">Beauty Pot</span>
            </Link>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Crafting unforgettable moments with nature&apos;s finest blooms since 2020. Every bouquet tells a story.
            </p>
            <div className="space-y-3 text-sm text-primary-200">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary-300" />
                <span>123 Blossom Street, New York, NY</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-300" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-300" />
                <span>hello@beautypot.com</span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-400 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-400 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-400 transition-colors">
                <AtSign className="w-4 h-4" />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-200 mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-300 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-300">
            &copy; {new Date().getFullYear()} Beauty Pot. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-primary-300">
            Made with <Heart className="w-3 h-3 text-primary-400 fill-primary-400" /> by Beauty Pot
          </div>
          <div className="flex items-center gap-6 text-xs text-primary-300">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}