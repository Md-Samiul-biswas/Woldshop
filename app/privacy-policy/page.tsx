import React from 'react';

export const metadata = {
  title: 'Privacy Policy & Data Protection | ShopWorld',
  description:
    'Read the ShopWorld Privacy Policy to understand how we handle user data, cookies, affiliate referral links, and data security.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/privacy-policy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        ShopWorld Privacy Policy
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          At <strong>ShopWorld</strong>, accessible from https://woldshop.samiulbiswas016.workers.dev, one of our main priorities is the privacy of our visitors. This Privacy Policy outlines the types of information that is collected and recorded by ShopWorld and how we use it.
        </p>
        <h3 className="text-base font-bold text-gray-900 pt-2">Log Files &amp; Web Analytics:</h3>
        <p>
          ShopWorld follows standard procedures for utilizing log files. These files log visitors when they navigate the website. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and number of clicks. These are not linked to any information that is personally identifiable.
        </p>
        <h3 className="text-base font-bold text-gray-900 pt-2">Affiliate Links &amp; Third-Party Partners:</h3>
        <p>
          ShopWorld participates in affiliate marketing programs, including the AliExpress Affiliate Program. Third-party ad servers or networks use technologies like cookies, JavaScript, or Web Beacons that are sent directly to users&apos; browsers when clicking outbound product links.
        </p>
        <h3 className="text-base font-bold text-gray-900 pt-2">Data Protection (GDPR &amp; CCPA):</h3>
        <p>
          We respect your data rights under international privacy laws. You have the right to request access to your personal data, request corrections, or request deletion of any stored contact details.
        </p>
      </div>
    </div>
  );
}
