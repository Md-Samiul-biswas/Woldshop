export interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  NEXT_PUBLIC_WC_STORE_URL?: string;
  WC_STORE_URL?: string;
  WC_CONSUMER_KEY?: string;
  WC_CONSUMER_SECRET?: string;
}

function getProductImage(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('watch')) return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800';
  if (n.includes('headphone') || n.includes('audio') || n.includes('anc')) return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';
  if (n.includes('blender') || n.includes('juicer')) return 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800';
  if (n.includes('charger') || n.includes('wireless') || n.includes('stand')) return 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800';
  if (n.includes('humidifier') || n.includes('lamp') || n.includes('drop')) return 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800';
  if (n.includes('pet') || n.includes('brush') || n.includes('cat') || n.includes('dog') || n.includes('purepurr')) return 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800';
  return 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const consumerKey = env.WC_CONSUMER_KEY || 'ck_4b23d4cb4911bee05c9dc0f45fb1a288cf1b675e';
    const consumerSecret = env.WC_CONSUMER_SECRET || 'cs_cb188ae6afd61485614fa84b54aac5c0f93ae210';
    const storeUrl = env.WC_STORE_URL || 'https://shop.budgetchoicebd.com';
    const auth = btoa(`${consumerKey}:${consumerSecret}`);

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

    // 1. GET /api/products - Live products from WooCommerce
    if (url.pathname === '/api/products' && request.method === 'GET') {
      try {
        const wcRes = await fetch(`${storeUrl}/wp-json/wc/v3/products?per_page=100&status=publish`, {
          headers: {
            'Authorization': `Basic ${auth}`,
            'User-Agent': 'ShopWorld-Cloudflare-Worker/1.0',
          },
        });

        if (!wcRes.ok) {
          throw new Error(`WooCommerce responded with status: ${wcRes.status}`);
        }

        const wcProducts: any = await wcRes.json();

        const formattedProducts = wcProducts.map((p: any) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: parseFloat(p.price || p.regular_price || '0'),
          regular_price: parseFloat(p.regular_price || p.price || '0'),
          description: p.description?.replace(/<[^>]*>?/gm, '') || p.name,
          short_description: p.short_description?.replace(/<[^>]*>?/gm, '') || '',
          images: p.images?.length > 0 
            ? p.images.map((img: any) => ({ id: img.id, src: img.src, alt: img.alt || p.name }))
            : [{ id: 1, src: getProductImage(p.name), alt: p.name }],
          categories: p.categories?.map((c: any) => ({ id: c.id, name: c.name, slug: c.slug })) || [],
          rating: parseFloat(p.average_rating || '5'),
          rating_count: parseInt(p.rating_count || '1'),
          in_stock: p.stock_status === 'instock',
          is_flash_deal: Boolean(p.on_sale),
          external_url: p.external_url || '',
          button_text: p.button_text || 'Buy on AliExpress',
        }));

        return new Response(JSON.stringify({ success: true, products: formattedProducts }), {
          headers: corsHeaders,
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ success: false, error: err.message, products: [] }), {
          status: 500,
          headers: corsHeaders,
        });
      }
    }

    // 2. DELETE /api/products/:id - Delete product from WooCommerce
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

        const wcRes = await fetch(`${storeUrl}/wp-json/wc/v3/products/${id}?force=true`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Basic ${auth}`,
            'User-Agent': 'ShopWorld-Cloudflare-Worker/1.0',
          },
        });

        const wcData = await wcRes.json();
        return new Response(JSON.stringify({ success: true, deleted: wcData }), {
          headers: corsHeaders,
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
          status: 500,
          headers: corsHeaders,
        });
      }
    }

    // 3. POST /api/products - Create product in WooCommerce
    if (url.pathname === '/api/products' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const wcRes = await fetch(`${storeUrl}/wp-json/wc/v3/products`, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/json',
            'User-Agent': 'ShopWorld-Cloudflare-Worker/1.0',
          },
          body: JSON.stringify({
            name: body.name,
            type: 'simple',
            regular_price: String(body.regular_price || body.price),
            sale_price: String(body.price),
            description: body.description || body.name,
            short_description: body.short_description || '',
            images: body.images?.map((url: string) => ({ src: url })) || [],
          }),
        });

        const newProd = await wcRes.json();
        return new Response(JSON.stringify({ success: true, product: newProd }), {
          headers: corsHeaders,
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ success: false, error: err.message }), {
          status: 500,
          headers: corsHeaders,
        });
      }
    }

    // 4. POST /api/orders - Checkout order sync to WooCommerce
    if (url.pathname === '/api/orders' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const { customer, items, subtotal, shipping, total, orderId } = body;

        const wcPayload = {
          payment_method: 'cod',
          payment_method_title: 'Cash on Delivery',
          set_paid: false,
          billing: {
            first_name: customer?.fullName || 'Customer',
            phone: customer?.phoneNumber || '',
            address_1: customer?.address || '',
          },
          shipping: {
            first_name: customer?.fullName || 'Customer',
            address_1: customer?.address || '',
          },
          line_items: (items || []).map((item: any) => ({
            product_id: item.id,
            quantity: item.quantity,
          })),
          shipping_lines: [
            {
              method_id: 'flat_rate',
              method_title: 'Delivery Charge',
              total: String(shipping || 60),
            },
          ],
        };

        const wcRes = await fetch(`${storeUrl}/wp-json/wc/v3/orders`, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/json',
            'User-Agent': 'ShopWorld-Cloudflare-Worker/1.0',
          },
          body: JSON.stringify(wcPayload),
        });

        const wcData = await wcRes.json();

        return new Response(
          JSON.stringify({
            success: true,
            order: {
              id: orderId,
              customer,
              items,
              subtotal,
              shipping,
              total,
              wcOrderId: (wcData as any)?.id,
            },
          }),
          { headers: corsHeaders }
        );
      } catch (err: any) {
        return new Response(
          JSON.stringify({ success: false, error: err.message }),
          { status: 500, headers: corsHeaders }
        );
      }
    }

    // 5. Serve the Next.js static storefront frontend from ASSETS
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Assets binding not configured', { status: 500 });
  },
};
