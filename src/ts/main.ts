import { initHome } from "./home.js";
import { initCarousel } from "./carousel.js";
import { initMobileMenu } from "./header.js";
import { initContactFormValidation } from "./contact.js";
import { initCatalog } from "./catalog.js";
import { initProductDetails } from "./product.js";
import { listenForCartUpdates, updateCartCounter } from "./cart-counter.js";
import { initCart } from "./cart.js";
import type { PageName } from "./types/page-name.type.js";
import { initLoginModal } from "./components/login-modal.component.js";

const pageInitializers: Record<PageName, Array<() => void>> = {
  home: [initHome, initCarousel],
  catalog: [initCatalog],
  about: [],
  contact: [initContactFormValidation],
  product: [initProductDetails],
  cart: [initCart],
};

const commonInitializers: Array<() => void> = [
  updateCartCounter,
  listenForCartUpdates,
  initMobileMenu,
  initLoginModal,
];

document.addEventListener("DOMContentLoaded", () => {
  initCommonFeatures();
  initCurrentPage();
});

function initCommonFeatures(): void {
  commonInitializers.forEach((initializer) => initializer());
}

function initCurrentPage(): void {
  const pageName = document.body.dataset.page as PageName | undefined;

  if (!pageName) {
    console.error("Missing data-page attribute.");
  } else {
    const initializers = pageInitializers[pageName];

    if (!initializers) {
      console.error("No initializers found for page: " + pageName);
      return;
    }

    initializers.forEach((initializer) => initializer());
  }
}
