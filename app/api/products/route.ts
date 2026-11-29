import { NextResponse } from 'next/server';
import { getDbProducts, saveDbProducts } from '@/lib/db';
import { Product } from '@/lib/types';

export async function GET() {
  try {
    const products = getDbProducts();
    return NextResponse.json({ success: true, products });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const products = getDbProducts();

    if (body.id) {
      // Update existing product
      const idx = products.findIndex((p) => p.id === body.id);
      if (idx > -1) {
        products[idx] = { ...products[idx], ...body };
        saveDbProducts(products);
        return NextResponse.json({ success: true, product: products[idx] });
      }
    }

    // Add new product
    const newProduct: Product = {
      id: Date.now(),
      name: body.name,
      slug: body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      price: parseFloat(body.price) || 0,
      regular_price: parseFloat(body.regular_price) || parseFloat(body.price) || 0,
      sale_price: body.sale_price ? parseFloat(body.sale_price) : undefined,
      on_sale: body.regular_price > body.price,
      featured: Boolean(body.featured),
      short_description: body.short_description || '',
      description: body.description || '',
      brand: body.brand || 'ShopWorld',
      sku: body.sku || `SW-${Math.floor(1000 + Math.random() * 9000)}`,
      stock_status: body.stock_status || 'instock',
      rating: 5.0,
      rating_count: 1,
      images: [
        {
          id: 1,
          src: body.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
          alt: body.name,
        },
      ],
      categories: [
        {
          id: 1,
          name: body.categoryName || 'Smart Watches',
          slug: body.categorySlug || 'smart-watch',
        },
      ],
    };

    products.unshift(newProduct);
    saveDbProducts(products);

    return NextResponse.json({ success: true, product: newProduct });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Product ID required' }, { status: 400 });
    }

    let products = getDbProducts();
    products = products.filter((p) => String(p.id) !== String(id));
    saveDbProducts(products);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
