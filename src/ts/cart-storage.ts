import type { CartItem } from "./types/cart-item.type.js";
import { CART_STORAGE_KEY } from "./constants/cart.constants.js";

export function getStoredCartItems(): CartItem[] {
  const cartItemsJson = localStorage.getItem(CART_STORAGE_KEY);

  if (!cartItemsJson) {
    return [];
  }

  try {
    const cartItems = JSON.parse(cartItemsJson);

    if (!Array.isArray(cartItems)) {
      return [];
    }

    return cartItems;
  } catch {
    return [];
  }
}

export function saveStoredCartItems(cartItems: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}
