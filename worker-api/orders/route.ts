import { NextResponse } from 'next/server';
import { getDbOrders, addDbOrder, updateDbOrderStatus } from '@/lib/db';
import { createWooCommerceOrder, isWooCommerceConfigured } from '@/lib/woocommerce';

export async function GET() {
  try {
    const orders = getDbOrders();
    return NextResponse.json({ success: true, orders });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customer, items, subtotal, shipping, total, orderId } = body;

    if (!customer || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid order payload' },
        { status: 400 }
      );
    }

    // 1. Save in local database
    const newOrder = addDbOrder({
      id: orderId,
      customer,
      items,
      subtotal,
      shipping,
      total,
    });

    // 2. Sync order directly to WooCommerce backend if configured
    let wcOrderResult = null;
    if (isWooCommerceConfigured) {
      try {
        wcOrderResult = await createWooCommerceOrder({
          customer,
          items,
          subtotal,
          shipping,
          total,
        });
        console.log('Order successfully synced to WooCommerce ID:', wcOrderResult?.id);
      } catch (wcErr) {
        console.error('WooCommerce sync warning (saved locally):', wcErr);
      }
    }

    return NextResponse.json({
      success: true,
      order: newOrder,
      wcOrder: wcOrderResult,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing orderId or status' },
        { status: 400 }
      );
    }

    const updated = updateDbOrderStatus(orderId, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
