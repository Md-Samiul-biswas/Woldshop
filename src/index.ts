export interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  NEXT_PUBLIC_WC_STORE_URL?: string;
  WC_STORE_URL?: string;
  WC_CONSUMER_KEY?: string;
  WC_CONSUMER_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. API: Orders endpoint (handles checkout submission directly to WooCommerce)
    if (url.pathname === '/api/orders' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const { customer, items, subtotal, shipping, total, orderId } = body;

        const consumerKey = env.WC_CONSUMER_KEY || 'ck_4b23d4cb4911bee05c9dc0f45fb1a288cf1b675e';
        const consumerSecret = env.WC_CONSUMER_SECRET || 'cs_cb188ae6afd61485614fa84b54aac5c0f93ae210';
        const storeUrl = env.WC_STORE_URL || 'https://shop.budgetchoicebd.com';

        const auth = btoa(`${consumerKey}:${consumerSecret}`);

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
          {
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
            },
          }
        );
      } catch (err: any) {
        return new Response(
          JSON.stringify({ success: false, error: err.message }),
          {
            status: 500,
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
            },
          }
        );
      }
    }

    // 2. Serve the Next.js static storefront frontend from ASSETS
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Assets binding not configured', { status: 500 });
  },
};
