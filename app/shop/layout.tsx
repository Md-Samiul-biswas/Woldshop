import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Products & Daily Deals | ShopWorld Global Catalog',
  description:
    'Explore our complete catalog of trending gadgets, smart electronics, headphones, kitchen blenders, and phone accessories at direct AliExpress deal prices.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/shop',
  },
  openGraph: {
    title: 'All Products & Daily Deals | ShopWorld Global Catalog',
    description:
      'Explore our complete catalog of trending gadgets, smart electronics, and home essentials with factory pricing and fast global shipping.',
    url: 'https://woldshop.samiulbiswas016.workers.dev/shop',
    siteName: 'ShopWorld',
    locale: 'en_US',
    type: 'website',
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
