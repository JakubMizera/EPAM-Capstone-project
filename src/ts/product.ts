import type { Product } from "./types/product.type.js";
import { getProductById, getProducts } from "./services/product.service.js";
import { ProductTab } from "./types/product-tab.type.js";
import { addCartItem, addProductToCart } from "./services/cart.service.js";
import { createProductCard } from "./components/product-card.component.js";
import { getProductDetailsUrl } from "./constants/routes.constants.js";
import {
  clearFormFieldsState,
  setFormStatus,
  validateEmailField,
  validateRatingValue,
  validateRequiredField,
} from "./utility/form-validation.utility.js";
import { formatPrice, getRatingStars } from "./utility/format.utility.js";
import { getRandomProductsExcept } from "./utility/product.utility.js";

class ProductDetailsPage {
  private products: Product[] = [];
  private selectedProduct: Product | null = null;
  private quantity = 1;
  private selectedReviewRating = 0;
  private youMayAlsoLikeNumber = 4;

  private selectedSize = "";
  private selectedColor = "";

  private productMainImage: HTMLImageElement | null;
  private productThumbnails: HTMLElement | null;
  private productName: HTMLElement | null;
  private productRating: HTMLElement | null;
  private productPrice: HTMLElement | null;
  private quantityValue: HTMLElement | null;
  private quantityDecreaseButton: HTMLButtonElement | null;
  private quantityIncreaseButton: HTMLButtonElement | null;
  private addToCartButton: HTMLButtonElement | null;
  private youMayAlsoLikeList: HTMLElement | null;
  private tabButtons: NodeListOf<HTMLButtonElement>;
  private tabContent: HTMLElement | null;
  private sizeSelect: HTMLSelectElement | null;
  private colorSelect: HTMLSelectElement | null;

  constructor() {
    this.productMainImage = document.querySelector<HTMLImageElement>(
      "#product-main-image",
    );
    this.productThumbnails = document.querySelector<HTMLElement>(
      "#product-thumbnails",
    );
    this.productName = document.querySelector<HTMLElement>("#product-name");
    this.productRating = document.querySelector<HTMLElement>("#product-rating");
    this.productPrice = document.querySelector<HTMLElement>("#product-price");
    this.quantityValue = document.querySelector<HTMLElement>("#quantity-value");
    this.quantityDecreaseButton =
      document.querySelector<HTMLButtonElement>("#quantity-decrease");
    this.quantityIncreaseButton =
      document.querySelector<HTMLButtonElement>("#quantity-increase");
    this.addToCartButton = document.querySelector<HTMLButtonElement>(
      "#product-add-to-cart",
    );
    this.youMayAlsoLikeList = document.querySelector<HTMLElement>(
      "#you-may-also-like-list",
    );
    this.tabButtons = document.querySelectorAll<HTMLButtonElement>(
      ".product-tab-button",
    );
    this.tabContent = document.querySelector<HTMLElement>(
      "#product-tab-content",
    );
    this.sizeSelect = document.querySelector<HTMLSelectElement>(
      "#product-size-select",
    );
    this.colorSelect = document.querySelector<HTMLSelectElement>(
      "#product-color-select",
    );
  }

  async init(): Promise<void> {
    const productId = this.getProductIdFromUrl();

    if (!productId) {
      this.renderError("Product ID was not provided.");
      return;
    }

    this.products = await getProducts();

    const product = await getProductById(productId);

    if (!product) {
      this.renderError("Product not found.");
      return;
    }

    this.selectedProduct = product;
    this.selectedSize = product.size;
    this.selectedColor = product.color;

    this.renderProduct(product);
    this.renderProductThumbnails(product);
    this.renderYouMayAlsoLike(product);
    this.renderTabContent(ProductTab.details);
    this.bindEvents();
  }

  private getProductIdFromUrl(): string | null {
    const params = new URLSearchParams(window.location.search);

    return params.get("id");
  }

  private renderProduct(product: Product): void {
    if (
      !this.productMainImage ||
      !this.productName ||
      !this.productRating ||
      !this.productPrice
    ) {
      return;
    }

    this.productMainImage.src = product.imageUrl;
    this.productMainImage.alt = product.name;

    this.productName.textContent = product.name;
    this.productRating.textContent = getRatingStars(product.rating);
    this.productPrice.textContent = formatPrice(product.price);

    this.renderProductOptions(product);
  }

  private renderProductOptions(product: Product): void {
    if (this.sizeSelect) {
      this.sizeSelect.value = product.size;
    }

    if (this.colorSelect) {
      this.colorSelect.value = product.color;
    }
  }

  private renderProductThumbnails(product: Product): void {
    if (!this.productThumbnails || !this.productMainImage) {
      return;
    }

    this.productThumbnails.innerHTML = "";

    const mockedImages = [
      product.imageUrl,
      product.imageUrl,
      product.imageUrl,
      product.imageUrl,
    ];

    mockedImages.forEach((imageUrl, index) => {
      const thumbnailButton = document.createElement("button");
      thumbnailButton.classList.add("product-thumbnail-button");
      thumbnailButton.type = "button";

      if (index === 0) {
        thumbnailButton.classList.add("is-active");
      }

      const thumbnailImage = document.createElement("img");
      thumbnailImage.src = imageUrl;
      thumbnailImage.alt = `${product.name} thumbnail ${index + 1}`;

      thumbnailButton.append(thumbnailImage);

      thumbnailButton.addEventListener("click", () => {
        this.changeMainImage(imageUrl, thumbnailButton);
      });

      this.productThumbnails?.append(thumbnailButton);
    });
  }

  private changeMainImage(
    imageUrl: string,
    selectedButton: HTMLButtonElement,
  ): void {
    if (!this.productMainImage) {
      return;
    }

    this.productMainImage.src = imageUrl;

    const thumbnailButtons =
      this.productThumbnails?.querySelectorAll<HTMLButtonElement>(
        ".product-thumbnail-button",
      );

    thumbnailButtons?.forEach((button) => {
      button.classList.remove("is-active");
    });

    selectedButton.classList.add("is-active");
  }

  private bindEvents(): void {
    this.quantityDecreaseButton?.addEventListener("click", () => {
      this.decreaseQuantity();
    });

    this.quantityIncreaseButton?.addEventListener("click", () => {
      this.increaseQuantity();
    });

    this.sizeSelect?.addEventListener("change", () => {
      this.selectedSize = this.sizeSelect?.value ?? "";
    });

    this.colorSelect?.addEventListener("change", () => {
      this.selectedColor = this.colorSelect?.value ?? "";
    });

    this.addToCartButton?.addEventListener("click", () => {
      this.addToCart();
    });

    this.tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedTab = button.dataset.tab as ProductTab | undefined;

        if (!selectedTab) {
          return;
        }

        this.changeTab(selectedTab, button);
      });
    });
  }

  private renderTabContent(tabName: ProductTab): void {
    if (!this.tabContent) {
      return;
    }

    if (tabName === ProductTab.details) {
      this.renderDetailsTab();
      return;
    }

    if (tabName === ProductTab.reviews) {
      this.renderReviewsTab();
      return;
    }

    if (tabName === ProductTab.shipping) {
      this.renderShippingTab();
    }
  }

  private renderDetailsTab(): void {
    if (!this.tabContent) {
      return;
    }

    this.tabContent.innerHTML = `
    <p class="product-description">
      Vestibulum commodo sapien non elit porttitor, vitae volutpat nibh
      mollis. Nulla porta risus id neque tempor, in efficitur justo
      imperdiet. Etiam a ex at ante tincidunt imperdiet. Nunc congue ex vel nisl viverra,
      sit amet aliquet lectus ullamcorper. Praesent luctus lacus non lorem elementum, eu tristique 
      sapien suscipit. Sed bibendum, ipsum nec viverra malesuada, erat nisi sodales purus,
      eget hendrerit dui ligula eu enim. Ut non est nisi. Pellentesque tristique pretium dolor eu commodo. 
      Proin iaculis nibh vitae lectus mollis bibendum. Quisque varius eget urna sit amet luctus.
    </p>
  `;
  }

  private renderReviewsTab(): void {
    if (!this.tabContent) {
      return;
    }

    this.selectedReviewRating = 0;

    this.tabContent.innerHTML = `
    <div class="product-reviews-content">
      <div class="product-reviews-list">
        <h3 class="product-reviews-title">
          1 review for ${this.selectedProduct?.name ?? "this product"}
        </h3>

        <article class="product-review">
          <img
            class="product-review-avatar"
            src="./../assets/images/Product Card/review customer.png"
            alt="Customer"
          />

          <div class="product-review-body">
            <div class="product-review-header">
              <div>
                <strong class="product-review-author">Ella Harper</strong>
                <span class="product-review-date">/ June 11, 2025</span>
              </div>

              <div class="product-review-rating">
                ★★★★☆
              </div>
            </div>

            <p class="product-review-text">
              Proin iaculis nibh vitae lectus mollis bibendum. Quisque varius
              eget urna sit amet luctus. Suspendisse potenti curabitur ac
              placerat est, sit amet sodales risus.
            </p>
          </div>
        </article>
      </div>

      <div class="product-review-form-wrapper">
        <h3 class="product-review-form-title">Add Review</h3>

        <p class="product-review-form-note">
          Your email address won't be shared with anybody. Required fields have
          the symbol <span class="form-property-required">*</span>
        </p>

        <form id="review-form" class="review-form" novalidate>
          <div class="review-rating-row">
            <span class="review-rating-label">
              Rate product
            </span>

            <div class="review-rating-stars" aria-label="Rate product">
              <button type="button" class="review-star-button" data-rating="1">☆</button>
              <button type="button" class="review-star-button" data-rating="2">☆</button>
              <button type="button" class="review-star-button" data-rating="3">☆</button>
              <button type="button" class="review-star-button" data-rating="4">☆</button>
              <button type="button" class="review-star-button" data-rating="5">☆</button>
            </div>
          </div>

          <p id="review-rating-error" class="form-error"></p>

          <div class="form-group">
            <textarea
              id="review-message"
              class="form-textarea review-textarea"
              placeholder="Your Review*"
            ></textarea>
            <p id="review-message-error" class="form-error"></p>
          </div>

          <div class="review-user-fields">
            <div class="form-group">
              <input
                id="review-name"
                class="form-input"
                type="text"
                placeholder="Your Name*"
              />
              <p id="review-name-error" class="form-error"></p>
            </div>

            <div class="form-group">
              <input
                id="review-email"
                class="form-input"
                type="email"
                placeholder="Your Email*"
              />
              <p id="review-email-error" class="form-error"></p>
            </div>
          </div>

          <label class="review-save-data">
            <input id="review-save-data" class="checkbox" type="checkbox" />
            <span>
              Save my name, email, and website in this browser for when I leave
              another comment.
            </span>
          </label>

          <button class="button submit-button" type="submit">
            SUBMIT
          </button>

          <p id="review-form-status" class="form-status"></p>
        </form>
      </div>
    </div>
  `;

    this.bindReviewForm();
  }

  private renderShippingTab(): void {
    if (!this.tabContent) {
      return;
    }

    this.tabContent.innerHTML = `
    <p class="product-description">
      Shipping usually takes 3-5 business days. Orders are packed safely and
      dispatched after confirmation.
    </p>
  `;
  }

  private decreaseQuantity(): void {
    if (this.quantity === 1) {
      return;
    }

    this.quantity -= 1;
    this.renderQuantity();
  }

  private increaseQuantity(): void {
    this.quantity += 1;
    this.renderQuantity();
  }

  private renderQuantity(): void {
    if (!this.quantityValue) {
      return;
    }

    this.quantityValue.textContent = String(this.quantity);
  }

  private addToCart(): void {
    if (!this.selectedProduct || !this.selectedSize || !this.selectedColor) {
      return;
    }

    addCartItem({
      productId: this.selectedProduct.id,
      name: this.selectedProduct.name,
      price: this.selectedProduct.price,
      imageUrl: this.selectedProduct.imageUrl,
      size: this.selectedSize,
      color: this.selectedColor,
      quantity: this.quantity,
    });
  }

  private renderYouMayAlsoLike(currentProduct: Product): void {
    if (!this.youMayAlsoLikeList) {
      return;
    }

    this.youMayAlsoLikeList.innerHTML = "";

    const randomProducts = getRandomProductsExcept(
      this.products,
      [currentProduct.id],
      this.youMayAlsoLikeNumber,
    );

    randomProducts.forEach((product) => {
      const productCard = createProductCard({
        product,
        detailsUrl: getProductDetailsUrl(product.id),
        buttonAction: "add-to-cart",
        onAddToCart: (selectedProduct) => addProductToCart(selectedProduct),
      });

      this.youMayAlsoLikeList?.append(productCard);
    });
  }

  private changeTab(
    tabName: ProductTab,
    selectedButton: HTMLButtonElement,
  ): void {
    this.tabButtons.forEach((button) => {
      button.classList.remove("is-active");
    });

    selectedButton.classList.add("is-active");

    this.renderTabContent(tabName);
  }

  private bindReviewForm(): void {
    const reviewForm = document.querySelector<HTMLFormElement>("#review-form");

    if (!reviewForm) {
      return;
    }

    const reviewMessage =
      document.querySelector<HTMLTextAreaElement>("#review-message");
    const reviewName = document.querySelector<HTMLInputElement>("#review-name");
    const reviewEmail =
      document.querySelector<HTMLInputElement>("#review-email");

    const reviewMessageError = document.querySelector<HTMLElement>(
      "#review-message-error",
    );
    const reviewNameError =
      document.querySelector<HTMLElement>("#review-name-error");
    const reviewEmailError = document.querySelector<HTMLElement>(
      "#review-email-error",
    );
    const reviewRatingError = document.querySelector<HTMLElement>(
      "#review-rating-error",
    );
    const reviewFormStatus = document.querySelector<HTMLElement>(
      "#review-form-status",
    );

    const starButtons = document.querySelectorAll<HTMLButtonElement>(
      ".review-star-button",
    );

    const validateReviewMessage = (): boolean => {
      return validateRequiredField(reviewMessage, reviewMessageError, "Review");
    };

    const validateReviewName = (): boolean => {
      return validateRequiredField(reviewName, reviewNameError, "Name");
    };

    const validateReviewEmail = (): boolean => {
      return validateEmailField(reviewEmail, reviewEmailError);
    };

    const validateReviewRating = (): boolean => {
      return validateRatingValue(this.selectedReviewRating, reviewRatingError);
    };

    const updateRatingView = (): void => {
      starButtons.forEach((button) => {
        const ratingValue = Number(button.dataset.rating);

        button.textContent =
          ratingValue <= this.selectedReviewRating ? "★" : "☆";

        button.classList.toggle(
          "is-selected",
          ratingValue <= this.selectedReviewRating,
        );
      });
    };

    starButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedReviewRating = Number(button.dataset.rating);
        updateRatingView();
        validateReviewRating();
      });
    });

    reviewMessage?.addEventListener("input", validateReviewMessage);
    reviewName?.addEventListener("input", validateReviewName);
    reviewEmail?.addEventListener("input", validateReviewEmail);

    reviewForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const isRatingValid = validateReviewRating();
      const isReviewValid = validateReviewMessage();
      const isNameValid = validateReviewName();
      const isEmailValid = validateReviewEmail();

      const isFormValid =
        isRatingValid && isReviewValid && isNameValid && isEmailValid;

      if (!isFormValid) {
        setFormStatus(
          reviewFormStatus,
          "Please correct the errors in the form.",
          "error",
        );

        return;
      }

      setFormStatus(
        reviewFormStatus,
        "Your review has been submitted successfully.",
        "success",
      );

      reviewForm.reset();

      this.selectedReviewRating = 0;
      updateRatingView();

      clearFormFieldsState(reviewForm);

      if (reviewRatingError) {
        reviewRatingError.textContent = "";
      }
    });
  }

  private renderError(message: string): void {
    const productPage = document.querySelector<HTMLElement>(".product-page");

    if (!productPage) {
      return;
    }

    productPage.innerHTML = `
      <section class="product-error">
        <h1>${message}</h1>
        <a href="/src/html/catalog.html">Back to catalog</a>
      </section>
    `;
  }
}

export async function initProductDetails(): Promise<void> {
  const productDetailsPage = new ProductDetailsPage();
  await productDetailsPage.init();
}
