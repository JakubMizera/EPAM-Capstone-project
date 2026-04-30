import type { CartItem } from "./../types/cart-item.type.js";
import type { Product } from "./../types/product.type.js";
import type { CartSummary } from "./../types/cart-summary.type.js";
import {
  CART_DISCOUNT_LIMIT,
  CART_DISCOUNT_PERCENT,
  CART_SHIPPING_PRICE,
  CART_UPDATED_EVENT,
} from "./../constants/cart.constants.js";
import { getStoredCartItems, saveStoredCartItems } from "./../cart-storage.js";

export function getCartItems(): CartItem[] {
  return getStoredCartItems();
}

export function countCartItems(cartItems = getCartItems()): number {
  return cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

export function getCartSubtotal(cartItems = getCartItems()): number {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

export function addCartItem(newCartItem: CartItem): void {
  const cartItems = getCartItems();

  const existingCartItem = cartItems.find((cartItem) => {
    return isSameCartItem(cartItem, newCartItem);
  });

  if (existingCartItem) {
    existingCartItem.quantity += newCartItem.quantity;
  } else {
    cartItems.push(newCartItem);
  }

  saveStoredCartItems(cartItems);
  notifyCartChanged();
}

export function addProductToCart(product: Product, quantity = 1): void {
  addCartItem({
    productId: product.id,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
    size: product.size,
    color: product.color,
    quantity,
  });
}

export function increaseCartItemQuantity(targetItem: CartItem): void {
  const cartItems = getCartItems();

  const existingCartItem = cartItems.find((cartItem) => {
    return isSameCartItem(cartItem, targetItem);
  });

  if (!existingCartItem) {
    return;
  }

  existingCartItem.quantity += 1;

  saveStoredCartItems(cartItems);
  notifyCartChanged();
}

export function decreaseCartItemQuantity(targetItem: CartItem): void {
  const cartItems = getCartItems();

  const existingCartItem = cartItems.find((cartItem) => {
    return isSameCartItem(cartItem, targetItem);
  });

  if (!existingCartItem || existingCartItem.quantity === 1) {
    return;
  }

  existingCartItem.quantity -= 1;

  saveStoredCartItems(cartItems);
  notifyCartChanged();
}

export function removeCartItem(targetItem: CartItem): void {
  const cartItems = getCartItems();

  const updatedCartItems = cartItems.filter((cartItem) => {
    return !isSameCartItem(cartItem, targetItem);
  });

  saveStoredCartItems(updatedCartItems);
  notifyCartChanged();
}

export function clearCart(): void {
  saveStoredCartItems([]);
  notifyCartChanged();
}

export function checkoutCart(): boolean {
  const cartItems = getCartItems();

  if (!cartItems.length) {
    return false;
  }

  clearCart();

  return true;
}

export function getCartSummary(cartItems = getCartItems()): CartSummary {
  const subtotal = getCartSubtotal(cartItems);
  const discount = getCartDiscount(subtotal);
  const shipping = cartItems.length ? CART_SHIPPING_PRICE : 0;
  const total = subtotal - discount + shipping;

  return {
    subtotal,
    discount,
    shipping,
    total,
  };
}

export function subscribeToCartUpdates(callback: () => void): void {
  window.addEventListener(CART_UPDATED_EVENT, callback);
}

function notifyCartChanged(): void {
  window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT));
}

function getCartDiscount(subtotal: number): number {
  if (subtotal <= CART_DISCOUNT_LIMIT) {
    return 0;
  }

  return subtotal * CART_DISCOUNT_PERCENT;
}

function isSameCartItem(cartItem: CartItem, targetItem: CartItem): boolean {
  return (
    cartItem.productId === targetItem.productId &&
    cartItem.size === targetItem.size &&
    cartItem.color === targetItem.color
  );
}
