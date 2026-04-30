import { addProductToCart } from "./services/cart.service.js";
import type { Product } from "./types/product.type.js";
import { getProducts } from "./services/product.service.js";
import {
  SortingOptions,
  SizeOptions,
  ColorOptions,
  CategoryOptions,
  SaleOptions,
  ProductFilters,
} from "./types/product-filter-sort.type.js";
import { createProductCard } from "./components/product-card.component.js";
import { getProductDetailsUrl } from "./constants/routes.constants.js";
import { capitalizeFirstLetter } from "./utility/format.utility.js";
import { createProductBestSetCard } from "./components/product-best-set-card.component.js";
import { getRandomProducts } from "./utility/product.utility.js";
import {
  getPaginatedItems,
  getPaginationRange,
  getTotalPages,
  renderPagination,
} from "./components/pagination.component.js";
import { getFilteredAndSortedProducts } from "./utility/product-filter-sort.utility.js";
import { showNotification } from "./utility/notification.utility.js";
import {
  CATALOG_INITIAL_PAGE,
  CATALOG_ITEMS_PER_PAGE,
  CATALOG_TOP_BEST_SETS_LIMIT,
} from "./constants/catalog.constants.js";
import {
  resetFilterDropdownView,
  updateFilterDropdownView,
} from "./utility/filter-dropdown.utility.js";

class CatalogPage {
  private products: Product[] = [];
  private currentPage = CATALOG_INITIAL_PAGE;

  private selectedSortingOption: SortingOptions = SortingOptions.default;
  private selectedSizeOption: SizeOptions = SizeOptions.default;
  private selectedColorOption: ColorOptions = ColorOptions.default;
  private selectedCategoryOption: CategoryOptions = CategoryOptions.default;
  private selectedSalesOption: SaleOptions = SaleOptions.default;

  private productsDisplayList: HTMLElement | null;
  private productsTopBestSetsList: HTMLElement | null;
  private paginationContainer: HTMLElement | null;
  private resultsCountElement: HTMLElement | null;
  private catalogSection: HTMLElement | null;
  private sortSelectButton: HTMLSelectElement | null;
  private filterButton: HTMLButtonElement | null;
  private filterSection: HTMLElement | null;
  private hideFiltersButton: HTMLButtonElement | null;
  private clearFiltersButton: HTMLButtonElement | null;
  private searchInput: HTMLInputElement | null;
  private searchButton: HTMLButtonElement | null;

  private sizeDropdownButton: HTMLButtonElement | null;
  private sizeOptionButtons: NodeListOf<HTMLButtonElement>;
  private colorDropdownButton: HTMLButtonElement | null;
  private colorOptionButtons: NodeListOf<HTMLButtonElement>;
  private categoryDropdownButton: HTMLButtonElement | null;
  private categoryOptionButtons: NodeListOf<HTMLButtonElement>;
  private saleDropdownButton: HTMLButtonElement | null;
  private saleOptionButtons: NodeListOf<HTMLButtonElement>;

  constructor() {
    this.productsDisplayList = document.querySelector<HTMLElement>(
      "#catalog-products-display-list",
    );
    this.productsTopBestSetsList =
      document.querySelector<HTMLElement>("#catalog-best-sets");
    this.paginationContainer = document.querySelector<HTMLElement>(
      "#catalog-pagination",
    );
    this.resultsCountElement = document.querySelector<HTMLElement>(
      "#catalog-results-count",
    );
    this.catalogSection = document.querySelector<HTMLElement>(
      ".catalog-products-display",
    );
    this.sortSelectButton = document.querySelector<HTMLSelectElement>(
      "#catalog-sort-select",
    );
    this.filterButton = document.querySelector<HTMLButtonElement>(
      "#catalog-filter-button",
    );
    this.clearFiltersButton = document.querySelector<HTMLButtonElement>(
      "#catalog-clear-filters-button",
    );
    this.filterSection =
      document.querySelector<HTMLElement>("#catalog-filters");
    this.hideFiltersButton = document.querySelector<HTMLButtonElement>(
      "#catalog-hide-filters-button",
    );
    this.searchInput = document.querySelector<HTMLInputElement>(
      "#catalog-search-input",
    );
    this.searchButton = document.querySelector<HTMLButtonElement>(
      "#catalog-search-button",
    );
    this.sizeDropdownButton = document.querySelector<HTMLButtonElement>(
      "#catalog-size-dropdown [data-filter-button]",
    );
    this.sizeOptionButtons = document.querySelectorAll<HTMLButtonElement>(
      "#catalog-size-dropdown [data-size-value]",
    );
    this.colorDropdownButton = document.querySelector<HTMLButtonElement>(
      "#catalog-color-dropdown [data-filter-button]",
    );
    this.colorOptionButtons = document.querySelectorAll<HTMLButtonElement>(
      "#catalog-color-dropdown [data-color-value]",
    );
    this.categoryDropdownButton = document.querySelector<HTMLButtonElement>(
      "#catalog-category-dropdown [data-filter-button]",
    );
    this.categoryOptionButtons = document.querySelectorAll<HTMLButtonElement>(
      "#catalog-category-dropdown [data-category-value]",
    );

    this.saleDropdownButton = document.querySelector<HTMLButtonElement>(
      "#catalog-sale-dropdown [data-filter-button]",
    );
    this.saleOptionButtons = document.querySelectorAll<HTMLButtonElement>(
      "#catalog-sale-dropdown [data-sale-value]",
    );
  }

  async init(): Promise<void> {
    if (
      !this.productsDisplayList ||
      !this.paginationContainer ||
      !this.resultsCountElement
    ) {
      return;
    }

    this.products = await getProducts();

    const topBestSets = getRandomProducts(
      this.products,
      CATALOG_TOP_BEST_SETS_LIMIT,
    );

    this.renderTopBestSets(topBestSets);

    this.bindEvents();
    this.updateView();
  }

  private renderTopBestSets(products: Product[]): void {
    if (!this.productsTopBestSetsList) {
      return;
    }

    this.productsTopBestSetsList.innerHTML = "";

    products.forEach((product) => {
      const productTopBestSet = createProductBestSetCard(product);
      this.productsTopBestSetsList?.append(productTopBestSet);
    });
  }

  private renderProducts(products: Product[]): void {
    if (!this.productsDisplayList) {
      return;
    }

    this.productsDisplayList.innerHTML = "";

    products.forEach((product) => {
      const productCard = createProductCard({
        product,
        detailsUrl: getProductDetailsUrl(product.id),
        buttonAction: "add-to-cart",
        onAddToCart: (selectedProduct) => addProductToCart(selectedProduct),
      });

      this.productsDisplayList?.append(productCard);
    });
  }

  private renderResultsCount(products: Product[]): void {
    if (!this.resultsCountElement) {
      return;
    }

    const { startItem, endItem, totalItems } = getPaginationRange(
      products.length,
      this.currentPage,
      CATALOG_ITEMS_PER_PAGE,
    );

    this.resultsCountElement.textContent = `Showing ${startItem}-${endItem} Of ${totalItems} Results`;
  }

  private scrollToCatalogTop(): void {
    this.catalogSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  private bindEvents(): void {
    this.sortSelectButton?.addEventListener("change", () => {
      this.selectedSortingOption = this.sortSelectButton
        ?.value as SortingOptions;
      this.currentPage = 1;
      this.updateView();
      this.scrollToCatalogTop();
    });

    this.filterButton?.addEventListener("click", () => {
      this.toggleFilters();
    });

    this.clearFiltersButton?.addEventListener("click", () => {
      this.clearFilters();
    });

    this.hideFiltersButton?.addEventListener("click", () => {
      this.hideFilters();
    });

    this.searchButton?.addEventListener("click", () => {
      this.handleSearch();
    });

    this.searchInput?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        this.handleSearch();
      }
    });

    this.sizeOptionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedSizeOption = button.dataset.sizeValue as SizeOptions;
        this.currentPage = 1;

        this.updateSizeDropdownView(button);
        this.updateView();
      });
    });

    this.colorOptionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedColorOption = button.dataset.colorValue as ColorOptions;
        this.currentPage = 1;

        this.updateColorDropdownView(button);
        this.updateView();
      });
    });

    this.categoryOptionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedCategoryOption = button.dataset
          .categoryValue as CategoryOptions;
        this.currentPage = 1;

        this.updateCategoryDropdownView(button);
        this.updateView();
      });
    });

    this.saleOptionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedSalesOption = button.dataset.saleValue as SaleOptions;
        this.currentPage = 1;

        this.updateSaleDropdownView(button);
        this.updateView();
      });
    });
  }

  private updateSizeDropdownView(selectedButton: HTMLButtonElement): void {
    updateFilterDropdownView({
      dropdownButton: this.sizeDropdownButton,
      optionButtons: this.sizeOptionButtons,
      selectedButton,
      selectedValue: this.selectedSizeOption,
      defaultValue: SizeOptions.default,
      defaultText: "Size",
      activeText: `Size: ${this.selectedSizeOption.toUpperCase()}`,
    });
  }

  private updateColorDropdownView(selectedButton: HTMLButtonElement): void {
    updateFilterDropdownView({
      dropdownButton: this.colorDropdownButton,
      optionButtons: this.colorOptionButtons,
      selectedButton,
      selectedValue: this.selectedColorOption,
      defaultValue: ColorOptions.default,
      defaultText: "Color",
      activeText: `Color: ${capitalizeFirstLetter(this.selectedColorOption)}`,
    });
  }

  private updateCategoryDropdownView(selectedButton: HTMLButtonElement): void {
    updateFilterDropdownView({
      dropdownButton: this.categoryDropdownButton,
      optionButtons: this.categoryOptionButtons,
      selectedButton,
      selectedValue: this.selectedCategoryOption,
      defaultValue: CategoryOptions.default,
      defaultText: "Category",
      activeText: `Category: ${capitalizeFirstLetter(
        this.selectedCategoryOption,
      )}`,
    });
  }

  private updateSaleDropdownView(selectedButton: HTMLButtonElement): void {
    const saleText =
      this.selectedSalesOption === SaleOptions.sale ? "Sale" : "No sale";

    updateFilterDropdownView({
      dropdownButton: this.saleDropdownButton,
      optionButtons: this.saleOptionButtons,
      selectedButton,
      selectedValue: this.selectedSalesOption,
      defaultValue: SaleOptions.default,
      defaultText: "Sales",
      activeText: `Sales: ${saleText}`,
    });
  }

  private clearFilters(): void {
    this.selectedSizeOption = SizeOptions.default;
    this.selectedColorOption = ColorOptions.default;
    this.selectedCategoryOption = CategoryOptions.default;
    this.selectedSalesOption = SaleOptions.default;
    this.currentPage = CATALOG_INITIAL_PAGE;

    resetFilterDropdownView({
      dropdownButton: this.sizeDropdownButton,
      optionButtons: this.sizeOptionButtons,
      defaultText: "Size",
      getOptionValue: (button) => button.dataset.sizeValue,
    });

    resetFilterDropdownView({
      dropdownButton: this.colorDropdownButton,
      optionButtons: this.colorOptionButtons,
      defaultText: "Color",
      getOptionValue: (button) => button.dataset.colorValue,
    });

    resetFilterDropdownView({
      dropdownButton: this.categoryDropdownButton,
      optionButtons: this.categoryOptionButtons,
      defaultText: "Category",
      getOptionValue: (button) => button.dataset.categoryValue,
    });

    resetFilterDropdownView({
      dropdownButton: this.saleDropdownButton,
      optionButtons: this.saleOptionButtons,
      defaultText: "Sales",
      getOptionValue: (button) => button.dataset.saleValue,
    });

    this.updateView();
  }

  private toggleFilters(): void {
    if (!this.filterSection || !this.filterButton) {
      return;
    }

    const isHidden = this.filterSection.classList.toggle(
      "catalog-filters-hidden",
    );

    this.filterButton.setAttribute("aria-expanded", String(!isHidden));
  }

  private hideFilters(): void {
    if (!this.filterSection || !this.filterButton) {
      return;
    }

    this.filterSection.classList.add("catalog-filters-hidden");
    this.filterButton.setAttribute("aria-expanded", "false");
  }

  private handleSearch(): void {
    const searchValue = this.searchInput?.value.trim().toLowerCase();

    if (!searchValue) {
      showNotification("Product not found");
      return;
    }

    const exactMatch = this.products.find(
      (product) => product.name.toLowerCase() === searchValue,
    );

    const partialMatch = this.products.find((product) =>
      product.name.toLowerCase().includes(searchValue),
    );

    const foundProduct = exactMatch ?? partialMatch;

    if (!foundProduct) {
      showNotification("Product not found");
      return;
    }

    window.location.href = `/src/html/product.html?id=${foundProduct.id}`;
  }

  private renderCatalogPagination(products: Product[]): void {
    if (!this.paginationContainer) {
      return;
    }

    const totalPages = getTotalPages(products.length, CATALOG_ITEMS_PER_PAGE);

    renderPagination({
      container: this.paginationContainer,
      currentPage: this.currentPage,
      totalPages,
      onPageChange: (pageNumber) => {
        this.currentPage = pageNumber;
        this.updateView();
        this.scrollToCatalogTop();
      },
    });
  }

  private getSelectedFilters(): ProductFilters {
    return {
      size: this.selectedSizeOption,
      color: this.selectedColorOption,
      category: this.selectedCategoryOption,
      sale: this.selectedSalesOption,
    };
  }

  private updateView(): void {
    const filteredAndSortedProducts = getFilteredAndSortedProducts(
      this.products,
      this.getSelectedFilters(),
      this.selectedSortingOption,
    );

    const paginatedProducts = getPaginatedItems(
      filteredAndSortedProducts,
      this.currentPage,
      CATALOG_ITEMS_PER_PAGE,
    );

    this.renderProducts(paginatedProducts);
    this.renderResultsCount(filteredAndSortedProducts);
    this.renderCatalogPagination(filteredAndSortedProducts);
  }
}

export async function initCatalog(): Promise<void> {
  const catalogPage = new CatalogPage();
  await catalogPage.init();
}
