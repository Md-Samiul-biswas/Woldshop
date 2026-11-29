import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cartContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchModal from '@/components/ui/SearchModal';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShopWorld – Best Online Shopping in Bangladesh',
  description: 'ShopWorld is a trusted multi-vendor online marketplace. Shop smart watches, electronics with fast delivery and secure checkout.',
  keywords: ['online shopping bangladesh', 'smart watch', 'tws earbuds', 'gadgets', 'dropshipping', 'fast delivery', 'shopworld'],
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'ShopWorld – Best Online Shopping in Bangladesh',
    description: 'Shop smart watches, electronics, earbuds and gadgets with fast delivery and secure checkout.',
    siteName: 'ShopWorld',
    locale: 'en_BD',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#f8fafc] text-[#23242a]`}>
        <CartProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <SearchModal />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
