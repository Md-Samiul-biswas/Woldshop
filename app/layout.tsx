import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cartContext';
import StoreLayoutWrapper from '@/components/layout/StoreLayoutWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://woldshop.samiulbiswas016.workers.dev'),
  title: {
    default: 'ShopWorld – Trending Tech Gadgets, Smartwatches & AliExpress Deals',
    template: '%s | ShopWorld',
  },
  description:
    'Discover top-rated trending gadgets, smart watches, wireless audio, kitchen blenders, and home essentials. Hand-picked AliExpress deals with tracked worldwide delivery and buyer protection.',
  keywords: [
    'aliexpress deals',
    'trending gadgets',
    'smart watch deals',
    'wireless earbuds',
    'portable blender',
    'wireless chargers',
    'dropshipping products',
    'discount gadgets',
    'tech accessories',
    'shopworld',
    'global shipping'
  ],
  authors: [{ name: 'ShopWorld Editorial Team' }],
  creator: 'ShopWorld',
  publisher: 'ShopWorld',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev',
  },
  openGraph: {
    title: 'ShopWorld – Trending Tech Gadgets & Global AliExpress Deals',
    description:
      'Discover top-rated trending gadgets, smart watches, wireless audio, and home essentials with factory pricing and fast global delivery.',
    url: 'https://woldshop.samiulbiswas016.workers.dev',
    siteName: 'ShopWorld',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShopWorld – Trending Deals & Global Finds',
    description:
      'Top-rated gadgets, smart watches, kitchen tools & home essentials at verified AliExpress discount prices.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLdOrg = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ShopWorld',
  url: 'https://woldshop.samiulbiswas016.workers.dev',
  logo: 'https://woldshop.samiulbiswas016.workers.dev/globe.svg',
  description:
    'Curated AliExpress deals, trending gadgets, smart electronics, and home essentials with tracked international delivery.',
};

const jsonLdWebsite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ShopWorld',
  url: 'https://woldshop.samiulbiswas016.workers.dev',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://woldshop.samiulbiswas016.workers.dev/shop?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#f8fafc] text-[#23242a]`}>
        <CartProvider>
          <StoreLayoutWrapper>
            {children}
          </StoreLayoutWrapper>
        </CartProvider>
      </body>
    </html>
  );
}
