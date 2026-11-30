import { INITIAL_PRODUCTS } from '../lib/productsData';
import { Product } from '../lib/types';

export interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

let workerProducts: Product[] = [...INITIAL_PRODUCTS];

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const corsHeaders = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // SEO: robots.txt for Googlebot & web crawlers
    if (url.pathname === '/robots.txt') {
      const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/*
Disallow: /cart
Disallow: /checkout
Disallow: /payment
Disallow: /order-success
Disallow: /my-account

Sitemap: https://woldshop.samiulbiswas016.workers.dev/sitemap.xml
`;
      return new Response(robotsTxt, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // SEO: sitemap.xml for Google indexing
    if (url.pathname === '/sitemap.xml') {
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/shop</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/categories</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/smart-watch</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/headphone</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/blender</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/mobiles</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/home-gadgets</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product-category/pet-care</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/anti-gravity-floating-water-drop-lamp-humidifier</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/3-in-1-foldable-magnetic-fast-wireless-charger</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/portable-usb-rechargeable-mini-smoothie-blender</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/anc-active-noise-cancelling-wireless-headphones</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/ultra-amoled-smart-watch-with-biometric-sensors</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/product/purepurr-3-in-1-steamy-pet-grooming-brush</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/about-us</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/contact-us</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/shipping</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/return-replacement</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/support</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/privacy-policy</loc>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>https://woldshop.samiulbiswas016.workers.dev/terms-conditions</loc>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
</urlset>`;
      return new Response(sitemapXml, {
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // 1. GET /api/products - Standalone edge product catalog
    if (url.pathname === '/api/products' && request.method === 'GET') {
      return new Response(JSON.stringify({ success: true, products: workerProducts }), {
        headers: corsHeaders,
      });
    }

    // 2. DELETE /api/products/:id - Delete product
    if (url.pathname.startsWith('/api/products') && request.method === 'DELETE') {
      try {
        const parts = url.pathname.split('/');
        const id = (parts.length > 2 && parts[2]) ? parts[2] : url.searchParams.get('id');

        if (!id) {
          return new Response(JSON.stringify({ success: false, error: 'Product ID required' }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        workerProducts = workerProducts.filter((p) => String(p.id) !== String(id));
        return new Response(JSON.stringify({ success: true, message: 'Product deleted' }), {
          headers: corsHeaders,
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
          status: 500,
          headers: corsHeaders,
        });
      }
    }

    // 3. POST /api/products - Create or Update product with full AliExpress details
    if (url.pathname === '/api/products' && request.method === 'POST') {
      try {
        const body: any = await request.json();

        // Check if updating an existing product
        if (body.id) {
          const idx = workerProducts.findIndex((p) => String(p.id) === String(body.id));
          if (idx !== -1) {
            workerProducts[idx] = { ...workerProducts[idx], ...body };
            return new Response(JSON.stringify({ success: true, product: workerProducts[idx] }), {
              headers: corsHeaders,
            });
          }
        }

        const newId = Date.now();
        const fallbackSlug = (body.name || 'product')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

        const newProduct: Product = {
          id: newId,
          name: body.name,
          slug: body.slug || fallbackSlug,
          price: parseFloat(body.price) || 0,
          regular_price: parseFloat(body.regular_price) || parseFloat(body.price) || 0,
          sale_price: body.price ? parseFloat(body.price) : undefined,
          on_sale: Boolean(body.regular_price && body.regular_price > body.price),
          featured: Boolean(body.featured),
          is_flash_deal: Boolean(body.is_flash_deal),
          short_description: body.short_description || '',
          description: body.description || body.short_description || body.name,
          brand: body.brand || 'AliExpress Official',
          seller_name: body.seller_name || body.brand || 'Verified Global Store',
          store_badge: body.store_badge || 'AliExpress Top Brand',
          sku: body.sku || `ALI-${Math.floor(1000 + Math.random() * 9000)}`,
          stock_status: body.stock_status || 'instock',
          in_stock: true,
          rating: parseFloat(body.rating) || 4.9,
          rating_count: parseInt(body.rating_count) || 120,
          orders_count: body.orders_count || '1,000+ sold',
          shipping_info: body.shipping_info || 'Free Global Tracked Shipping',
          delivery_time: body.delivery_time || '7-12 Days Delivery',
          buyer_protection: body.buyer_protection || 'AliExpress 75-Day Buyer Protection Guarantee',
          button_text: body.button_text || 'BUY NOW ON ALIEXPRESS',
          affiliate_url: body.affiliate_url || body.external_url || '',
          external_url: body.external_url || body.affiliate_url || '',
          highlights: Array.isArray(body.highlights) ? body.highlights : (body.highlights ? [body.highlights] : []),
          images: Array.isArray(body.images) && body.images.length > 0
            ? body.images.map((img: any, i: number) => typeof img === 'string' ? { id: i + 1, src: img, alt: body.name } : img)
            : [{ id: 1, src: body.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', alt: body.name }],
          categories: [
            {
              id: 1,
              name: body.categoryName || 'General',
              slug: body.categorySlug || 'general',
            },
          ],
        };

        workerProducts = [newProduct, ...workerProducts];

        return new Response(JSON.stringify({ success: true, product: newProduct }), {
          headers: corsHeaders,
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
          status: 500,
          headers: corsHeaders,
        });
      }
    }

    // 5. Serve the Next.js static storefront frontend from ASSETS with clean HTML rewrites
    if (env.ASSETS) {
      const pathname = url.pathname;
      const hasExtension = /\.[a-zA-Z0-9]+$/.test(pathname);

      // If it has an extension (like .js, .css, .png, .jpg, .svg, .json, .txt, etc.), fetch directly
      if (hasExtension || pathname === '/') {
        return env.ASSETS.fetch(request);
      }

      const cleanPath = pathname.replace(/\/$/, '');

      // 5.1 Try direct static HTML file (e.g. /shop -> /shop.html)
      const htmlUrl = new URL(request.url);
      htmlUrl.pathname = `${cleanPath}.html`;
      const htmlRes = await env.ASSETS.fetch(new Request(htmlUrl.toString(), request));
      if (htmlRes.status === 200) {
        const headers = new Headers(htmlRes.headers);
        headers.set('Content-Type', 'text/html; charset=utf-8');
        return new Response(htmlRes.body, { status: 200, headers });
      }

      // 5.2 Try directory index (e.g. /shop -> /shop/index.html)
      const indexUrl = new URL(request.url);
      indexUrl.pathname = `${cleanPath}/index.html`;
      const indexRes = await env.ASSETS.fetch(new Request(indexUrl.toString(), request));
      if (indexRes.status === 200) {
        const headers = new Headers(indexRes.headers);
        headers.set('Content-Type', 'text/html; charset=utf-8');
        return new Response(indexRes.body, { status: 200, headers });
      }

      // 5.3 Dynamic Product Route fallback:
      // If visiting /product/[any-slug], serve the product detail page template so client hydrates it
      if (pathname.startsWith('/product/')) {
        const productTemplateUrl = new URL(request.url);
        productTemplateUrl.pathname = '/product/item.html';
        const pRes = await env.ASSETS.fetch(new Request(productTemplateUrl.toString(), request));
        if (pRes.status === 200) {
          const headers = new Headers(pRes.headers);
          headers.set('Content-Type', 'text/html; charset=utf-8');
          return new Response(pRes.body, { status: 200, headers });
        }
      }

      // 5.4 Fallback to default asset fetch (e.g. SPA fallback)
      return env.ASSETS.fetch(request);
    }

    return new Response('Assets binding not configured', { status: 500 });
  },
};
