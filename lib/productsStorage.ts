import { Product } from './types';
import { INITIAL_PRODUCTS } from './productsData';

const STORAGE_KEY = 'shopworld_aliexpress_products_v2';

export function getClientProducts(): Product[] {
  if (typeof window === 'undefined') {
    return INITIAL_PRODUCTS;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    // If empty array was saved, re-seed with initial products
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  } catch (e) {
    console.error('Failed to read products from localStorage:', e);
    return INITIAL_PRODUCTS;
  }
}

export function saveClientProducts(products: Product[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error('Failed to save products to localStorage:', e);
  }
}

export function addClientProduct(product: Product): Product[] {
  const current = getClientProducts();
  const updated = [product, ...current];
  saveClientProducts(updated);
  return updated;
}

export function deleteClientProduct(id: string | number): Product[] {
  const current = getClientProducts();
  const updated = current.filter((p) => String(p.id) !== String(id));
  saveClientProducts(updated);
  return updated;
}

export function updateClientProduct(product: Product): Product[] {
  const current = getClientProducts();
  const idx = current.findIndex((p) => String(p.id) === String(product.id));
  if (idx !== -1) {
    current[idx] = product;
    saveClientProducts(current);
  }
  return current;
}
