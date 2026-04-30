import type { Product } from "./../types/product.type.js";
import {
  CategoryOptions,
  ColorOptions,
  SaleOptions,
  SizeOptions,
  SortingOptions,
  type ProductFilters
} from "../types/product-filter-sort.type.js";

export function getFilteredAndSortedProducts(
  products: Product[],
  filters: ProductFilters,
  sortingOption: SortingOptions,
): Product[] {
  const filteredProducts = filterProducts(products, filters);

  return sortProducts(filteredProducts, sortingOption);
}

function filterProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  return products
    .filter((product) => matchesSizeFilter(product, filters.size))
    .filter((product) => matchesColorFilter(product, filters.color))
    .filter((product) => matchesCategoryFilter(product, filters.category))
    .filter((product) => matchesSaleFilter(product, filters.sale));
}

function sortProducts(
  products: Product[],
  sortingOption: SortingOptions,
): Product[] {
  const sortedProducts = [...products];

  switch (sortingOption) {
    case SortingOptions.priceAsc:
      return sortedProducts.sort((a, b) => a.price - b.price);

    case SortingOptions.priceDesc:
      return sortedProducts.sort((a, b) => b.price - a.price);

    case SortingOptions.popularityDesc:
      return sortedProducts.sort((a, b) => b.popularity - a.popularity);

    case SortingOptions.ratingDesc:
      return sortedProducts.sort((a, b) => b.rating - a.rating);

    case SortingOptions.default:
    default:
      return sortedProducts;
  }
}

function matchesSizeFilter(
  product: Product,
  selectedSize: SizeOptions,
): boolean {
  if (selectedSize === SizeOptions.default) {
    return true;
  }

  return product.size === selectedSize;
}

function matchesColorFilter(
  product: Product,
  selectedColor: ColorOptions,
): boolean {
  if (selectedColor === ColorOptions.default) {
    return true;
  }

  return product.color === selectedColor;
}

function matchesCategoryFilter(
  product: Product,
  selectedCategory: CategoryOptions,
): boolean {
  if (selectedCategory === CategoryOptions.default) {
    return true;
  }

  return product.category === selectedCategory;
}

function matchesSaleFilter(
  product: Product,
  selectedSale: SaleOptions,
): boolean {
  if (selectedSale === SaleOptions.default) {
    return true;
  }

  const shouldShowSaleProducts = selectedSale === SaleOptions.sale;

  return product.salesStatus === shouldShowSaleProducts;
}
