import type {
  CreateProductCardOptions,
  ProductCardButtonAction,
} from "../types/product-card-options.type.js";
import { formatPrice } from "../utility/format.utility.js";

export function createProductCard(
  options: CreateProductCardOptions,
): HTMLElement {
  const {
    product,
    detailsUrl,
    buttonAction,
    imageUrl = product.imageUrl,
    buttonText,
    onAddToCart,
  } = options;

  const productContainer = document.createElement("div");
  productContainer.classList.add("product-container");

  const productImageWrapper = document.createElement("div");
  productImageWrapper.classList.add("product-image-wrapper");

  const productLink = document.createElement("a");
  productLink.href = detailsUrl;
  productLink.setAttribute("aria-label", `View details for ${product.name}`);
  productLink.classList.add("product-image-link");

  const productImage = document.createElement("img");
  productImage.src = imageUrl;
  productImage.alt = product.name;

  const productName = document.createElement("h3");
  productName.classList.add("product-description");
  productName.textContent = product.name;

  const productPrice = document.createElement("h4");
  productPrice.classList.add("product-price");
  productPrice.textContent = formatPrice(product.price);

  const productButton = document.createElement("button");
  productButton.classList.add("button", "product-button");
  productButton.type = "button";
  productButton.textContent = buttonText ?? getDefaultButtonText(buttonAction);

  productButton.addEventListener("click", () => {
    if (buttonAction === "add-to-cart") {
      onAddToCart?.(product);
      return;
    }

    window.location.href = detailsUrl;
  });

  productLink.append(productImage);
  productImageWrapper.append(productLink);

  if (product.salesStatus) {
    const productSale = document.createElement("div");
    productSale.classList.add("product-sale");
    productSale.textContent = "SALE";

    productImageWrapper.append(productSale);
  }

  productContainer.append(
    productImageWrapper,
    productName,
    productPrice,
    productButton,
  );

  return productContainer;
}

function getDefaultButtonText(action: ProductCardButtonAction): string {
  if (action === "add-to-cart") {
    return "Add To Cart";
  }

  return "View product";
}
