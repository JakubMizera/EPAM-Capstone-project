import type { Product } from "./../types/product.type.js";

export function getRandomProducts(
  products: Product[],
  limit: number,
): Product[] {
  return [...products].sort(() => Math.random() - 0.5).slice(0, limit);
}

export function getRandomProductsExcept(
  products: Product[],
  excludedProductIds: string[],
  limit: number,
): Product[] {
  return products
    .filter((product) => {
      return excludedProductIds.indexOf(product.id) === -1;
    })
    .sort(() => Math.random() - 0.5)
    .slice(0, limit);
}
