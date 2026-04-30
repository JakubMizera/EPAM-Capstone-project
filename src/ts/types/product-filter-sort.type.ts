export enum SortingOptions {
  default = "default",
  priceAsc = "priceAsc",
  priceDesc = "priceDesc",
  popularityDesc = "popularityDesc",
  ratingDesc = "ratingDesc",
}

export enum SizeOptions {
  default = "",
  small = "S",
  medium = "M",
  large = "L",
  extraLarge = "XL",
  smallAndLarge = "S-L",
  mixedSet = "S, M, XL",
}

export enum ColorOptions {
  default = "",
  red = "red",
  blue = "blue",
  green = "green",
  black = "black",
  grey = "grey",
  yellow = "yellow",
  pink = "pink",
}

export enum CategoryOptions {
  default = "",
  carryOns = "carry-ons",
  suitcases = "suitcases",
  luggageSets = "luggage sets",
  kidsLuggage = "kids' luggage",
}

export enum SaleOptions {
  default = "",
  sale = "true",
  noSale = "false",
}

export type ProductFilters = {
  size: SizeOptions;
  color: ColorOptions;
  category: CategoryOptions;
  sale: SaleOptions;
};
