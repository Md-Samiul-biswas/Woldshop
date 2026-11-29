import fs from 'fs';
import path from 'path';
import { Product, Category } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from './mockData';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// Ensure directory and initial files exist
function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(INITIAL_PRODUCTS, null, 2), 'utf-8');
  }

  if (!fs.existsSync(CATEGORIES_FILE)) {
    fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(INITIAL_CATEGORIES, null, 2), 'utf-8');
  }

  if (!fs.existsSync(ORDERS_FILE)) {
    const demoOrders = [
      {
        id: 'SW-894210',
        customer: {
          fullName: 'Tanvir Hossain',
          phoneNumber: '01711223344',
          address: 'House # 42, Road # 7, Dhanmondi, Dhaka',
          deliveryArea: 'inside_dhaka',
          deliveryCharge: 60,
          paymentMethod: 'cod',
          notes: 'Call before delivery',
        },
        items: [
          {
            id: '101-Black-',
            productId: 101,
            name: 'P9 Pro Max TWS Wireless Bluetooth Headphones',
            price: 1350,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
            selectedColor: 'Black',
          },
        ],
        subtotal: 1350,
        shipping: 60,
        total: 1410,
        status: 'Pending', // Pending, Confirmed, Shipped, Delivered, Cancelled
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      },
      {
        id: 'SW-772195',
        customer: {
          fullName: 'Nusrat Jahan',
          phoneNumber: '01855667788',
          address: 'Nasirabad Housing Society, Chattogram',
          deliveryArea: 'outside_dhaka',
          deliveryCharge: 100,
          paymentMethod: 'cod',
        },
        items: [
          {
            id: '102-Titanium Grey-',
            productId: 102,
            name: 'X10 2-in-1 Smart Watch with Built-in Earbuds',
            price: 2650,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
            selectedColor: 'Titanium Grey',
          },
        ],
        subtotal: 2650,
        shipping: 100,
        total: 2750,
        status: 'Confirmed',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
    ];
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(demoOrders, null, 2), 'utf-8');
  }

  if (!fs.existsSync(SETTINGS_FILE)) {
    const defaultSettings = {
      siteName: 'ShopWorld',
      hotline: '+880 1800-000000',
      email: 'support@shopworld.com',
      shippingInsideDhaka: 60,
      shippingOutsideDhaka: 100,
      currency: '৳',
      dropshipSupplier: 'CJdropshipping',
      autoSyncSupplier: false,
    };
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(defaultSettings, null, 2), 'utf-8');
  }
}

// Ensure files are present on import
ensureDataFiles();

// Products DB
export function getDbProducts(): Product[] {
  ensureDataFiles();
  try {
    const raw = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error(e);
    return INITIAL_PRODUCTS;
  }
}

export function saveDbProducts(products: Product[]) {
  ensureDataFiles();
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
}

// Categories DB
export function getDbCategories(): Category[] {
  ensureDataFiles();
  try {
    const raw = fs.readFileSync(CATEGORIES_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error(e);
    return INITIAL_CATEGORIES;
  }
}

export function saveDbCategories(categories: Category[]) {
  ensureDataFiles();
  fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(categories, null, 2), 'utf-8');
}

// Orders DB
export interface StoredOrder {
  id: string;
  customer: {
    fullName: string;
    phoneNumber: string;
    address: string;
    deliveryArea: 'inside_dhaka' | 'outside_dhaka';
    deliveryCharge: number;
    paymentMethod: 'cod' | 'bkash';
    notes?: string;
  };
  items: any[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export function getDbOrders(): StoredOrder[] {
  ensureDataFiles();
  try {
    const raw = fs.readFileSync(ORDERS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error(e);
    return [];
  }
}

export function saveDbOrders(orders: StoredOrder[]) {
  ensureDataFiles();
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
}

export function addDbOrder(order: Omit<StoredOrder, 'id' | 'createdAt' | 'status'> & { id?: string }): StoredOrder {
  const orders = getDbOrders();
  const newOrder: StoredOrder = {
    ...order,
    id: order.id || `SW-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder); // newest first
  saveDbOrders(orders);
  return newOrder;
}

export function updateDbOrderStatus(orderId: string, status: StoredOrder['status']): StoredOrder | null {
  const orders = getDbOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  orders[idx].status = status;
  saveDbOrders(orders);
  return orders[idx];
}

// Settings DB
export function getDbSettings() {
  ensureDataFiles();
  try {
    const raw = fs.readFileSync(SETTINGS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return {
      siteName: 'ShopWorld',
      hotline: '+880 1800-000000',
      shippingInsideDhaka: 60,
      shippingOutsideDhaka: 100,
    };
  }
}

export function saveDbSettings(settings: any) {
  ensureDataFiles();
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
}
