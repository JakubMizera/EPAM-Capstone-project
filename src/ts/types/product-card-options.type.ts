import { Product } from "./product.type";

export type CreateProductCardOptions = {
  product: Product;
  detailsUrl: string;
  buttonAction: ProductCardButtonAction;
  imageUrl?: string;
  buttonText?: string;
  onAddToCart?: (product: Product) => void;
};

export type ProductCardButtonAction = "add-to-cart" | "view-product";
