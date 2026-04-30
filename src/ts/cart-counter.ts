import {
  countCartItems,
  subscribeToCartUpdates,
} from "./services/cart.service.js";

export function updateCartCounter(): void {
  const cartCounter = document.querySelector<HTMLElement>(
    "[data-cart-counter]",
  );

  if (!cartCounter) {
    return;
  }

  const cartItemsCount = countCartItems();

  if (cartItemsCount === 0) {
    cartCounter.textContent = "";
    cartCounter.classList.remove("is-visible");
    return;
  }

  cartCounter.textContent = String(cartItemsCount);
  cartCounter.classList.add("is-visible");
}

export function listenForCartUpdates(): void {
  subscribeToCartUpdates(updateCartCounter);
}
