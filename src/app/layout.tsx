import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/layout/Providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingFlowers from '@/components/ui/FloatingFlowers';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Beauty Pot | Premium Flower Boutique',
  description:
    'Discover handcrafted luxury bouquets at Beauty Pot. Premium fresh flowers, same-day delivery, and eco-friendly packaging. Perfect for birthdays, anniversaries, weddings, and every special moment.',
  keywords: ['flower boutique', 'luxury bouquets', 'fresh flowers', 'same day delivery', 'premium florist', 'beauty pot'],
  openGraph: {
    title: 'Beauty Pot | Premium Flower Boutique',
    description: 'Handcrafted luxury bouquets for every occasion. Fresh, premium flowers delivered to your door.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Beauty Pot',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beauty Pot | Premium Flower Boutique',
    description: 'Handcrafted luxury bouquets for every occasion.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} smooth-scroll`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-warm-white font-body text-text-primary antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingFlowers />
        </Providers>
      </body>
    </html>
  );
}