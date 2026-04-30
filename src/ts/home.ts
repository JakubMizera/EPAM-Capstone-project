import { addProductToCart } from "./services/cart.service.js";
import type { Product } from "./types/product.type.js";
import { getProducts } from "./services/product.service.js";
import { createProductCard } from "./components/product-card.component.js";
import { getProductDetailsUrl } from "./constants/routes.constants.js";
import {
  getRandomProducts,
  getRandomProductsExcept,
} from "./utility/product.utility.js";

class HomePage {
  private products: Product[] = [];
  private selectedProductsNumber = 4;
  private newProductsNumber = 4;

  private selectedProductsList: HTMLElement | null;
  private newProductsList: HTMLElement | null;

  constructor() {
    this.selectedProductsList = document.querySelector<HTMLElement>(
      "#home-selected-products-list",
    );
    this.newProductsList = document.querySelector<HTMLElement>(
      "#home-new-products-list",
    );
  }

  async init(): Promise<void> {
    if (!this.selectedProductsList && !this.newProductsList) {
      return;
    }

    this.products = await getProducts();

    const selectedProducts = getRandomProducts(
      this.products,
      this.selectedProductsNumber,
    );

    const selectedProductIds = selectedProducts.map((product) => product.id);

    const newProducts = getRandomProductsExcept(
      this.products,
      selectedProductIds,
      this.newProductsNumber,
    );

    this.renderSelectedProducts(selectedProducts);
    this.renderNewProducts(newProducts);
  }

  private renderSelectedProducts(products: Product[]): void {
    if (!this.selectedProductsList) {
      return;
    }

    this.selectedProductsList.innerHTML = "";

    products.forEach((product) => {
      const productCard = createProductCard({
        product,
        detailsUrl: getProductDetailsUrl(product.id),
        imageUrl: this.getHomeImageUrl(product.imageUrl),
        buttonAction: "add-to-cart",
        onAddToCart: (selectedProduct) => addProductToCart(selectedProduct),
      });

      this.selectedProductsList?.append(productCard);
    });
  }

  private renderNewProducts(products: Product[]): void {
    if (!this.newProductsList) {
      return;
    }

    this.newProductsList.innerHTML = "";

    products.forEach((product) => {
      const productCard = createProductCard({
        product,
        detailsUrl: getProductDetailsUrl(product.id),
        imageUrl: this.getHomeImageUrl(product.imageUrl),
        buttonAction: "view-product",
      });

      this.newProductsList?.append(productCard);
    });
  }

  private getHomeImageUrl(imageUrl: string): string {
    return imageUrl.replace("../assets/", "./assets/");
  }
}

export async function initHome(): Promise<void> {
  const homePage = new HomePage();
  await homePage.init();
}
