# 🌍 ShopWorld — Project Context & Handover Documentation

This document contains the complete architectural, deployment, and operational context for the **ShopWorld** project. You can copy this file into any other AI assistant, prompt, or workspace to immediately resume development without losing context.

---

## 📌 1. Project Overview & Business Model

* **Project Name:** ShopWorld
* **Business Model:** AliExpress Affiliate & SEO-focused Multi-Category Showcase Store
* **Target Audience:** International (USA, UK, Canada, Australia, Europe & Global)
* **Currency:** USD (`$`)
* **Core Value Proposition:** Fast, edge-rendered product catalog optimized for Google Organic SEO. Product detail pages feature high-converting **"BUY ON ALIEXPRESS"** call-to-action buttons redirecting visitors to AliExpress with affiliate tracking cookies.

---

## 🔗 2. Live Links & Deployment URLs

| Resource | URL | Notes |
| :--- | :--- | :--- |
| **Live Storefront** | [https://woldshop.samiulbiswas016.workers.dev](https://woldshop.samiulbiswas016.workers.dev) | Deployed on Cloudflare Workers |
| **All Products Catalog** | [https://woldshop.samiulbiswas016.workers.dev/shop](https://woldshop.samiulbiswas016.workers.dev/shop) | Category filtering & sorting |
| **Admin Panel** | [https://woldshop.samiulbiswas016.workers.dev/admin](https://woldshop.samiulbiswas016.workers.dev/admin) | Protected admin dashboard (AliExpress Product Manager) |
| **Product Uploader** | [https://woldshop.samiulbiswas016.workers.dev/admin/products/new](https://woldshop.samiulbiswas016.workers.dev/admin/products/new) | Full AliExpress Details & Affiliate Link Uploader |
| **Architecture** | **100% Standalone Next.js** | Decoupled from WordPress; zero hosting costs, edge-fast |
| **GitHub Repository** | [https://github.com/Md-Samiul-biswas/Woldshop](https://github.com/Md-Samiul-biswas/Woldshop) | `main` branch triggers auto-deploy |

---

## 🔐 3. Access Credentials & API Keys

### Admin Panel Credentials (Next.js `/admin`):
* **Username:** `admin`
* **Password:** `admin123`
* **Auth Guard:** Stored in `localStorage` under key `shopworld_admin_auth`.

### Headless WordPress Credentials:
* **URL:** `https://shop.budgetchoicebd.com/wp-admin/`
* **Username:** `admin`

### WooCommerce REST API (Configured in Edge Worker `src/index.ts`):
* **Store URL:** `https://shop.budgetchoicebd.com`
* **Consumer Key:** `ck_4b23d4cb4911bee05c9dc0f45fb1a288cf1b675e`
* **Consumer Secret:** `cs_cb188ae6afd61485614fa84b54aac5c0f93ae210`

---

## 🏗️ 4. Technical Architecture & Tech Stack

* **Framework:** Next.js 16 (App Router, Turbopack, React 19)
* **Styling:** Tailwind CSS (v4) + Lucide React Icons
* **Static Export:** `output: 'export'` in `next.config.ts`, generating static assets in `./out`.
* **Edge Routing & Backend Proxy:** Cloudflare Workers (`src/index.ts` + `wrangler.jsonc`).
  * `GET /api/products`: Queries WooCommerce `/wp-json/wc/v3/products` and formats data with relevant Unsplash fallback images.
  * `POST /api/products`: Allows creating products in WooCommerce.
  * `DELETE /api/products/:id`: Allows deleting products with `force=true`.
  * `POST /api/orders`: Records checkout orders into WooCommerce.
  * All static assets (`./out`) are served with SPA fallback: `not_found_handling: "single-page-application"`.

---

## 📁 5. Directory Structure & Key Files

```
d:\wo-nextjs/
├── app/
│   ├── layout.tsx                # Root layout with StoreLayoutWrapper
│   ├── page.tsx                  # Homepage with HeroSlider, Categories & Live Grid
│   ├── shop/page.tsx             # All products catalog with dynamic sorting/filter
│   ├── product/[slug]/page.tsx   # Dynamic product detail page (renders ProductDetailClient)
│   ├── product-category/[slug]/  # Category-filtered product grid
│   ├── checkout/page.tsx         # International global checkout form
│   ├── admin/
│   │   ├── layout.tsx            # Admin auth guard & sidebar (no store header/footer)
│   │   ├── login/page.tsx        # Branded admin login screen
│   │   ├── products/page.tsx     # Live product management (WooCommerce sync)
│   │   └── settings/page.tsx     # Store theme customizer (Logo, banners, links)
├── components/
│   ├── product/
│   │   ├── ProductInfo.tsx       # AliExpress Affiliate CTA button & Buyer Protection
│   │   ├── ProductCard.tsx       # Product card with "View Deal" button
│   │   └── ProductDetailClient.tsx # Client-side product loader from /api/products
│   ├── layout/
│   │   ├── StoreLayoutWrapper.tsx # Hides Header/Footer on /admin routes
│   │   ├── Header.tsx            # Responsive navigation & search trigger
│   │   └── Footer.tsx            # International footer & disclosures
├── lib/
│   ├── mockData.ts               # Cleaned mock data (PRODUCTS array is empty [])
│   ├── settings.ts               # StoreSettings types, defaults (USD $), localStorage helper
│   ├── utils.ts                  # formatPrice() in USD ($) and calculateDiscount()
│   └── types.ts                  # Product, Category, and Cart interfaces
├── src/
│   └── index.ts                  # Cloudflare Edge Worker API bridge
├── wrangler.jsonc                # Cloudflare Workers configuration
└── next.config.ts                # Next.js config with output: 'export'
```

---

## 🛒 6. AliExpress Affiliate Feature Implementation & SEO Architecture

1. **Outbound Affiliate Links & Google Link Guidelines:**
   * Every product page checks for `product.external_url` or `product.affiliate_url`.
   * If not set manually, it automatically generates a live AliExpress search target:
     `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(product.name)}`.
   * Buttons use `target="_blank" rel="nofollow sponsored noopener noreferrer"` strictly complying with Google Search Central guidelines for affiliate and commercial links.
2. **Search Engine Optimization (SEO) Master Setup:**
   * **XML Sitemap (`sitemap.xml`):** Generated in `public/sitemap.xml` and served by Cloudflare Edge Worker at `/sitemap.xml` with priority and change frequencies for all static pages, category archives, and product URLs.
   * **Robots Directives (`robots.txt`):** Served at `/robots.txt` allowing search crawlers while disallowing administrative and private checkout routes (`/admin`, `/cart`, `/checkout`, `/my-account`). References the canonical sitemap.
   * **Canonical URLs:** Configured in `metadataBase: new URL('https://woldshop.samiulbiswas016.workers.dev')` and rendered on all page headers via `<link rel="canonical">`.
   * **Structured Data (Schema.org JSON-LD):**
     * `schema.org/Organization`: Global organization identity, logo, and store description.
     * `schema.org/WebSite`: SearchAction schema enabling Google Sitelinks Search Box.
     * `schema.org/Product`: Rich snippets on product pages with USD pricing, stock availability, brand, ratings, and reviews.
     * `schema.org/BreadcrumbList`: Multi-level navigational breadcrumb hierarchy.
   * **Social Metadata:** Dynamic OpenGraph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) and Twitter Cards (`summary_large_image`).
   * **FTC & Google SEO Affiliate Disclosure:** Displayed on all product pages and in the global footer.
3. **Buyer Confidence Badges:**
   * Highlights AliExpress Official Buyer Protection, 150+ country tracked shipping, and direct factory pricing.

---

## ⚙️ 7. Development & Deployment Commands

### Install Dependencies:
```bash
npm install
```

### Run Local Development:
```bash
npm run dev
```

### Build Static Output:
```bash
npm run build
```
*(Builds into `./out` ready for Cloudflare Workers Assets).*

### Deploy to Cloudflare:
Push changes to the `main` branch of the GitHub repo:
```bash
git add .
git commit -m "Your commit message"
git push origin main
```
Cloudflare Workers Builds will automatically detect the commit, run `npm run build`, and deploy the latest Worker.

---

## 📋 8. Next Recommended Steps for Any Assistant

1. **AliExpress Portals Integration:**
   * In [portals.aliexpress.com](https://portals.aliexpress.com/), generate specific deep affiliate tracking links for selected products.
   * Paste the tracking link in WooCommerce under the product's **External URL** field so clicks include the user's specific affiliate Tracking ID.
2. **Auto-Import Plugin:**
   * Recommended WordPress plugin: **AliAffiliate** or **DropshipMe** to 1-click import hundreds of AliExpress products directly with images, descriptions, and affiliate tags.
3. **Custom Domain:**
   * In Cloudflare Dashboard, connect a custom domain (e.g., `shopworld.store` or `shopworld.com`) to the `woldshop` Worker.
