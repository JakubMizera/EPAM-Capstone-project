export const PRODUCT_DETAILS_PAGE_URL = "/src/html/product.html";

export function getProductDetailsUrl(productId: string): string {
  return `${PRODUCT_DETAILS_PAGE_URL}?id=${productId}`;
}
