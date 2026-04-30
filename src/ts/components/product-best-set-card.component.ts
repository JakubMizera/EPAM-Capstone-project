import type { Product } from "../types/product.type.js";
import { getProductDetailsUrl } from "../constants/routes.constants.js";
import { formatPrice, getRatingStars } from "../utility/format.utility.js";

export function createProductBestSetCard(product: Product): HTMLElement {
  const productBestSetContainer = document.createElement("div");
  productBestSetContainer.classList.add("product-best-set-container");

  const productImageLink = document.createElement("a");
  productImageLink.href = getProductDetailsUrl(product.id);
  productImageLink.setAttribute(
    "aria-label",
    `View details for ${product.name}`,
  );
  productImageLink.classList.add("product-best-set-image-link");

  const productImage = document.createElement("img");
  productImage.src = product.imageUrl;
  productImage.alt = product.name;
  productImage.classList.add("product-best-set-image");

  const productInfo = document.createElement("div");
  productInfo.classList.add("product-best-set-info");

  const productName = document.createElement("h4");
  productName.textContent = product.name;

  const productRating = document.createElement("div");
  productRating.classList.add("product-best-set-rating");
  productRating.textContent = getRatingStars(product.rating);

  const productPrice = document.createElement("span");
  productPrice.classList.add("product-best-set-price");
  productPrice.textContent = formatPrice(product.price);

  productImageLink.append(productImage);
  productInfo.append(productName, productRating, productPrice);
  productBestSetContainer.append(productImageLink, productInfo);

  return productBestSetContainer;
}
