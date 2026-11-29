import React from 'react';

export const metadata = {
  title: 'Cookie Policy | ShopWorld',
  description:
    'Learn how ShopWorld uses cookies and local storage to optimize user browsing sessions and preserve preferences.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/cookie-policy',
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        ShopWorld Cookie Policy
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          We use cookies and local browser storage to keep track of your shopping cart items, selected preferences, and provide a faster browsing experience.
        </p>
        <p>
          You can choose to disable cookies through your individual browser options. Detailed information about cookie management with specific web browsers can be found at the browsers&apos; respective websites.
        </p>
      </div>
    </div>
  );
}
