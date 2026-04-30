import type { CartItem } from "./types/cart-item.type.js";
import {
  checkoutCart,
  clearCart,
  decreaseCartItemQuantity,
  getCartItems,
  getCartSummary,
  increaseCartItemQuantity,
  removeCartItem,
} from "./services/cart.service.js";
import {
  capitalizeFirstLetter,
  formatPrice,
} from "./utility/format.utility.js";

class CartPage {
  private cartItemsList: HTMLTableSectionElement | null;
  private clearCartButton: HTMLButtonElement | null;
  private checkoutButton: HTMLButtonElement | null;
  private cartDiscountRow: HTMLElement | null;
  private cartSubtotal: HTMLElement | null;
  private cartShipping: HTMLElement | null;
  private cartTotal: HTMLElement | null;
  private cartStatus: HTMLElement | null;
  private cartDiscount: HTMLElement | null;

  constructor() {
    this.cartItemsList =
      document.querySelector<HTMLTableSectionElement>("#cart-items-list");
    this.clearCartButton =
      document.querySelector<HTMLButtonElement>("#cart-clear-button");
    this.checkoutButton = document.querySelector<HTMLButtonElement>(
      "#cart-checkout-button",
    );
    this.cartDiscountRow =
      document.querySelector<HTMLElement>("#cart-discount-row");
    this.cartSubtotal = document.querySelector<HTMLElement>("#cart-subtotal");
    this.cartShipping = document.querySelector<HTMLElement>("#cart-shipping");
    this.cartTotal = document.querySelector<HTMLElement>("#cart-total");
    this.cartStatus = document.querySelector<HTMLElement>("#cart-status");
    this.cartDiscount = document.querySelector<HTMLElement>("#cart-discount");
  }

  init(): void {
    this.bindEvents();
    this.renderCart();
  }

  private bindEvents(): void {
    this.clearCartButton?.addEventListener("click", () => {
      this.clearShoppingCart();
    });

    this.checkoutButton?.addEventListener("click", () => {
      this.checkout();
    });
  }

  private renderCart(): void {
    this.renderCartItems();
    this.renderCartSummary();
  }

  private renderCartItems(): void {
    if (!this.cartItemsList) {
      return;
    }

    const cartItems = getCartItems();

    this.cartItemsList.innerHTML = "";

    if (!cartItems.length) {
      this.renderEmptyCart();
      return;
    }

    cartItems.forEach((cartItem) => {
      const cartItemRow = this.createCartItemRow(cartItem);
      this.cartItemsList?.append(cartItemRow);
    });
  }

  private renderCartSummary(): void {
    const { subtotal, discount, shipping, total } = getCartSummary();

    if (this.cartSubtotal) {
      this.cartSubtotal.textContent = formatPrice(subtotal);
    }

    if (this.cartDiscount) {
      this.cartDiscount.textContent = formatPrice(discount);
    }

    if (this.cartShipping) {
      this.cartShipping.textContent = formatPrice(shipping);
    }

    if (this.cartTotal) {
      this.cartTotal.textContent = formatPrice(total);
    }

    if (this.cartDiscountRow) {
      this.cartDiscountRow.classList.toggle("is-hidden", discount === 0);
    }
  }

  private clearShoppingCart(): void {
    clearCart();
    this.renderCart();

    if (this.cartStatus) {
      this.cartStatus.textContent = "";
    }
  }

  private checkout(): void {
    const wasCheckoutSuccessful = checkoutCart();

    if (!wasCheckoutSuccessful) {
      return;
    }

    this.renderCart();

    if (this.cartStatus) {
      this.cartStatus.textContent = "Thank you for your purchase.";
    }
  }

  private createCartItemRow(cartItem: CartItem): HTMLTableRowElement {
    const row = document.createElement("tr");
    row.classList.add("cart-item-row");

    row.innerHTML = `
      <td class="cart-product-image-cell" data-label="Image">
        <img
          class="cart-product-image"
          src="${cartItem.imageUrl}"
          alt="${cartItem.name}"
        />
      </td>

      <td class="cart-product-name" data-label="Product Name">
        ${cartItem.name}
      </td>

      <td class="cart-product-size" data-label="Size">
        ${cartItem.size}
      </td>

      <td class="cart-product-color" data-label="Color">
        ${capitalizeFirstLetter(cartItem.color)}
      </td>

      <td class="cart-product-price" data-label="Price">
        ${formatPrice(cartItem.price)}
      </td>

      <td class="cart-product-quantity" data-label="Quantity">
       <div class="cart-quantity-controls">
         <button
           class="cart-quantity-button"
           data-quantity-action="decrease"
           type="button"
           ${cartItem.quantity === 1 ? "disabled" : ""}
         >-</button>

         <span class="cart-quantity-value">${cartItem.quantity}</span>

         <button
           class="cart-quantity-button"
           data-quantity-action="increase"
           type="button"
         >+</button>
       </div>
      </td>

      <td class="cart-product-total" data-label="Total">
        ${formatPrice(cartItem.price * cartItem.quantity)}
      </td>

      <td class="cart-product-delete" data-label="Delete">
        <button
          class="cart-delete-button"
          type="button"
          aria-label="Remove ${cartItem.name} from cart"
        >
          <img src="./../assets/icons/cart/trash-icon.svg" alt="" />
        </button>
      </td>
    `;

    const increaseButton = row.querySelector<HTMLButtonElement>(
      '[data-quantity-action="increase"]',
    );

    const decreaseButton = row.querySelector<HTMLButtonElement>(
      '[data-quantity-action="decrease"]',
    );

    const deleteButton = row.querySelector<HTMLButtonElement>(
      ".cart-delete-button",
    );

    increaseButton?.addEventListener("click", () => {
      increaseCartItemQuantity(cartItem);
      this.renderCart();
    });

    decreaseButton?.addEventListener("click", () => {
      decreaseCartItemQuantity(cartItem);
      this.renderCart();
    });

    deleteButton?.addEventListener("click", () => {
      removeCartItem(cartItem);
      this.renderCart();
    });

    return row;
  }

  private renderEmptyCart(): void {
    if (!this.cartItemsList) {
      return;
    }

    this.cartItemsList.innerHTML = `
      <tr class="cart-empty-row">
        <td colspan="8">
          Your cart is empty. Use the catalog to add new items.
        </td>
      </tr>
    `;
  }
}

export function initCart(): void {
  const cartPage = new CartPage();
  cartPage.init();
}
