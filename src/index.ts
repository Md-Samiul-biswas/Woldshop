export interface Env {
  NEXT_PUBLIC_WC_STORE_URL?: string;
  WC_STORE_URL?: string;
  WC_CONSUMER_KEY?: string;
  WC_CONSUMER_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === '/api/health') {
      return new Response(JSON.stringify({ status: 'ok', store: 'ShopWorld', timestamp: new Date().toISOString() }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Proxy WooCommerce API calls directly if needed
    if (url.pathname.startsWith('/api/wc/')) {
      const targetPath = url.pathname.replace('/api/wc/', '/wp-json/wc/v3/');
      const wcUrl = `https://shop.budgetchoicebd.com${targetPath}${url.search}`;
      const auth = btoa(`${env.WC_CONSUMER_KEY || 'ck_4b23d4cb4911bee05c9dc0f45fb1a288cf1b675e'}:${env.WC_CONSUMER_SECRET || 'cs_cb188ae6afd61485614fa84b54aac5c0f93ae210'}`);
      
      const res = await fetch(wcUrl, {
        method: request.method,
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: request.method !== 'GET' ? await request.text() : undefined,
      });

      return new Response(res.body, {
        status: res.status,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    // Default welcome page for Worker
    return new Response(
      `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>ShopWorld | Global Smart Store</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #081621; color: white; margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; text-align: center; }
    .card { background: #112233; padding: 40px; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); max-width: 500px; border: 1px solid #1a334d; }
    h1 { color: #F26E1D; margin: 0 0 10px; font-size: 28px; }
    p { color: #94a3b8; font-size: 15px; line-height: 1.6; }
    .btn { display: inline-block; background: #02718f; color: white; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: bold; margin-top: 20px; transition: 0.2s; }
    .btn:hover { background: #038cb2; }
    .badge { background: #02718f22; color: #38bdf8; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; border: 1px solid #02718f55; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">Cloudflare Worker Live</span>
    <h1>ShopWorld Online Store</h1>
    <p>আপনার ক্লাউডফ্লেয়ার ওয়ার্কার সফলভাবে ডিপ্লয় হয়েছে এবং WooCommerce ব্যাকএন্ডের সাথে যুক্ত আছে।</p>
    <a href="https://shop.budgetchoicebd.com" class="btn" target="_blank">WooCommerce ব্যাকএন্ড ভিজিট করুন</a>
  </div>
</body>
</html>`,
      {
        headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      }
    );
  },
};
