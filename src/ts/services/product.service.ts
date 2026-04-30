import type { Product, ProductsResponse } from "./../types/product.type.js";

const PRODUCTS_DATA_URL = "/src/assets/data.json";

let productsCache: Product[] | null = null;
let productsRequest: Promise<Product[]> | null = null;

export async function getProducts(): Promise<Product[]> {
  if (productsCache) {
    return productsCache;
  }

  if (!productsRequest) {
    productsRequest = fetchProducts();
  }

  try {
    productsCache = await productsRequest;
    return productsCache;
  } catch (error) {
    productsRequest = null;
    throw error;
  }
}

export async function getProductById(
  productId: string,
): Promise<Product | null> {
  const products = await getProducts();

  return products.find((product) => product.id === productId) ?? null;
}

async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_DATA_URL);

  if (!response.ok) {
    throw new Error(`Failed to load products. Status: ${response.status}`);
  }

  const productsResponse: ProductsResponse = await response.json();

  return productsResponse.data;
}
