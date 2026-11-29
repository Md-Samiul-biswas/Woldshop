import { Product, Category, OrderSubmission } from './types';
import { PRODUCTS, CATEGORIES } from './mockData';

const STORE_URL = process.env.NEXT_PUBLIC_WC_STORE_URL || process.env.WC_STORE_URL;
const CONSUMER_KEY = process.env.WC_CONSUMER_KEY;
const CONSUMER_SECRET = process.env.WC_CONSUMER_SECRET;

export const isWooCommerceConfigured = Boolean(STORE_URL && CONSUMER_KEY && CONSUMER_SECRET);

export async function getProducts(): Promise<Product[]> {
  if (!isWooCommerceConfigured) {
    return PRODUCTS;
  }

  try {
    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
    const res = await fetch(`${STORE_URL}/wp-json/wc/v3/products?per_page=50`, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error('Failed to fetch from WooCommerce');
    const data = await res.json();
    return data.map((item: any) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      price: parseFloat(item.price) || 0,
      regular_price: parseFloat(item.regular_price) || parseFloat(item.price) || 0,
      sale_price: parseFloat(item.sale_price) || undefined,
      on_sale: item.on_sale,
      featured: item.featured,
      short_description: item.short_description?.replace(/<[^>]+>/g, ''),
      description: item.description?.replace(/<[^>]+>/g, ''),
      images: item.images?.map((img: any) => ({
        id: img.id,
        src: img.src,
        alt: img.alt || item.name,
      })) || [],
      categories: item.categories || [],
      rating: parseFloat(item.average_rating) || 4.8,
      rating_count: item.rating_count || 12,
      stock_status: item.stock_status,
      sku: item.sku,
    }));
  } catch (error) {
    console.error('WooCommerce API Error, falling back to local data:', error);
    return PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function getCategories(): Promise<Category[]> {
  if (!isWooCommerceConfigured) {
    return CATEGORIES;
  }

  try {
    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
    const res = await fetch(`${STORE_URL}/wp-json/wc/v3/products/categories?per_page=30`, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) throw new Error('Failed to fetch categories');
    const data = await res.json();
    return data.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      image: cat.image?.src || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      count: cat.count,
    }));
  } catch (error) {
    console.error('WooCommerce Categories API Error:', error);
    return CATEGORIES;
  }
}

export async function createWooCommerceOrder(order: OrderSubmission) {
  if (!isWooCommerceConfigured) {
    console.log('WooCommerce not configured, logged local order:', order);
    return { success: true, id: `LOCAL-${Date.now()}` };
  }

  try {
    const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
    const lineItems = order.items.map((i) => ({
      product_id: i.productId,
      quantity: i.quantity,
    }));

    const res = await fetch(`${STORE_URL}/wp-json/wc/v3/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        payment_method: order.customer.paymentMethod === 'cod' ? 'cod' : 'bacs',
        payment_method_title: order.customer.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment',
        set_paid: false,
        billing: {
          first_name: order.customer.fullName,
          phone: order.customer.phoneNumber,
          address_1: order.customer.address,
          country: 'BD',
        },
        shipping: {
          first_name: order.customer.fullName,
          address_1: order.customer.address,
          country: 'BD',
        },
        line_items: lineItems,
        shipping_lines: [
          {
            method_id: 'flat_rate',
            method_title: order.customer.deliveryArea === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka',
            total: order.shipping.toString(),
          },
        ],
      }),
    });

    if (!res.ok) throw new Error('Order creation failed on WooCommerce');
    return await res.json();
  } catch (err) {
    console.error('WooCommerce create order failed:', err);
    throw err;
  }
}
