export interface ProductVariation {
  id: number;
  name: string;
  options: string[];
}

export interface Product {
  id: number | string;
  name: string;
  slug: string;
  permalink?: string;
  price: number;
  regular_price: number;
  sale_price?: number;
  on_sale: boolean;
  featured?: boolean;
  short_description?: string;
  description: string;
  images: { id: number; src: string; alt: string }[];
  categories: { id: number; name: string; slug: string }[];
  rating: number;
  rating_count: number;
  orders_count?: string | number;
  stock_status: 'instock' | 'outofstock';
  in_stock?: boolean;
  is_flash_deal?: boolean;
  sku?: string;
  attributes?: {
    name: string;
    options: string[];
  }[];
  specifications?: Record<string, string>;
  brand?: string;
  seller_name?: string;
  store_badge?: string;
  affiliate_url?: string;
  external_url?: string;
  button_text?: string;
  shipping_info?: string;
  delivery_time?: string;
  buyer_protection?: string;
  highlights?: string[];
}

export interface Category {
  id: number | string;
  name: string;
  slug: string;
  image?: string;
  count?: number;
  subcategories?: { id: number | string; name: string; slug: string }[];
}

export interface CartItem {
  id: number | string;
  productId: number | string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface OrderCustomerInfo {
  fullName: string;
  phoneNumber: string;
  address: string;
  deliveryArea: 'inside_dhaka' | 'outside_dhaka';
  deliveryCharge: number;
  notes?: string;
  paymentMethod: 'cod' | 'bkash';
}

export interface OrderSubmission {
  customer: OrderCustomerInfo;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}
