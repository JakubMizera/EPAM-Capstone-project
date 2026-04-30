import {
  clearElementText,
  clearFieldState,
  clearFormStatus,
  setFormStatus,
  validateEmailField,
  validatePasswordField,
} from "../utility/form-validation.utility.js";

class LoginModal {
  private accountButton: HTMLButtonElement | null = null;
  private modal: HTMLDivElement | null = null;
  private overlay: HTMLDivElement | null = null;
  private closeButton: HTMLButtonElement | null = null;
  private form: HTMLFormElement | null = null;

  private emailInput: HTMLInputElement | null = null;
  private passwordInput: HTMLInputElement | null = null;

  private emailError: HTMLParagraphElement | null = null;
  private passwordError: HTMLParagraphElement | null = null;
  private status: HTMLParagraphElement | null = null;

  private passwordToggleButton: HTMLButtonElement | null = null;

  init(): void {
    this.render();
    this.assignElements();
    this.addEventListeners();
  }

  private render(): void {
    const existingModal = document.querySelector("#login-modal");

    if (existingModal) {
      return;
    }

    document.body.insertAdjacentHTML("beforeend", this.getTemplate());
  }

  private getTemplate(): string {
    return `
      <div id="login-modal" class="login-modal" aria-hidden="true">
        <div id="login-modal-overlay" class="login-modal-overlay"></div>

        <div
          class="login-modal-content"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
        >
          <button
            id="login-modal-close-button"
            class="login-modal-close-button"
            type="button"
            aria-label="Close login modal"
          >
            ×
          </button>

          <h2 id="login-modal-title" class="login-modal-title">Log In</h2>

          <form id="login-form" class="login-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="login-email">
                Email address <span class="form-property-required">*</span>
              </label>

              <input
                id="login-email"
                class="form-input"
                name="email"
                type="email"
                autocomplete="email"
              />

              <p id="login-email-error" class="form-error"></p>
            </div>

            <div class="form-group">
              <label class="form-label" for="login-password">
                Password <span class="form-property-required">*</span>
              </label>

              <div class="login-password-wrapper">
                <input
                  id="login-password"
                  class="form-input login-password-input"
                  name="password"
                  type="password"
                  autocomplete="current-password"
                />
              <button
                id="login-password-toggle"
                class="login-password-toggle is-password-hidden"
                type="button"
                aria-label="Show password"
              >
                <img
                  id="login-password-toggle-icon"
                  class="login-password-toggle-icon"
                  src="/src/assets/icons/header/see-password-icon.svg"
                  alt="see password icon"
                />
              </button>
              </div>

              <p id="login-password-error" class="form-error"></p>
            </div>

            <div class="login-form-options">
              <label class="login-remember-label">
                <input id="login-remember" class="checkbox" type="checkbox" />
                <span>Remember me</span>
              </label>

              <a href="#" class="login-forgot-password-link">
                Forgot Your Password?
              </a>
            </div>

            <button class="button login-submit-button" type="submit">
              Log In
            </button>

            <p id="login-status" class="form-status"></p>
          </form>
        </div>
      </div>
    `;
  }

  private assignElements(): void {
    this.accountButton = document.querySelector("#account-button");
    this.modal = document.querySelector("#login-modal");
    this.overlay = document.querySelector("#login-modal-overlay");
    this.closeButton = document.querySelector("#login-modal-close-button");
    this.form = document.querySelector("#login-form");

    this.emailInput = document.querySelector("#login-email");
    this.passwordInput = document.querySelector("#login-password");

    this.emailError = document.querySelector("#login-email-error");
    this.passwordError = document.querySelector("#login-password-error");
    this.status = document.querySelector("#login-status");

    this.passwordToggleButton = document.querySelector(
      "#login-password-toggle",
    );
  }

  private addEventListeners(): void {
    this.accountButton?.addEventListener("click", () => this.openModal());
    this.overlay?.addEventListener("click", () => this.closeModal());
    this.closeButton?.addEventListener("click", () => this.closeModal());

    this.form?.addEventListener("submit", (event) => {
      this.handleSubmit(event);
    });

    this.passwordToggleButton?.addEventListener("click", () => {
      this.togglePasswordVisibility();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.isModalOpen()) {
        this.closeModal();
      }
    });

    this.emailInput?.addEventListener("input", () => {
      this.validateEmail();
    });

    this.passwordInput?.addEventListener("input", () => {
      this.validatePassword();
    });
  }

  private openModal(): void {
    if (!this.modal) {
      return;
    }

    this.modal.classList.add("is-open");
    this.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    this.emailInput?.focus();
  }

  private closeModal(): void {
    if (!this.modal) {
      return;
    }

    this.modal.classList.remove("is-open");
    this.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    this.resetForm();
  }

  private isModalOpen(): boolean {
    return this.modal?.classList.contains("is-open") ?? false;
  }

  private handleSubmit(event: SubmitEvent): void {
    event.preventDefault();

    const isEmailValid = this.validateEmail();
    const isPasswordValid = this.validatePassword();

    if (!isEmailValid || !isPasswordValid) {
      setFormStatus(this.status, "Please correct the errors above.", "error");
      return;
    }

    setFormStatus(this.status, "Logged in successfully.", "success");

    window.setTimeout(() => {
      this.closeModal();
    }, 700);
  }

  private validateEmail(): boolean {
    return validateEmailField(this.emailInput, this.emailError);
  }

  private validatePassword(): boolean {
    return validatePasswordField(this.passwordInput, this.passwordError);
  }

  private togglePasswordVisibility(): void {
    if (!this.passwordInput || !this.passwordToggleButton) {
      return;
    }

    const isPasswordVisible = this.passwordInput.type === "text";
    const shouldHidePassword = isPasswordVisible;

    this.passwordInput.type = shouldHidePassword ? "password" : "text";

    this.passwordToggleButton.classList.toggle(
      "is-password-hidden",
      shouldHidePassword,
    );

    this.passwordToggleButton.setAttribute(
      "aria-label",
      shouldHidePassword ? "Show password" : "Hide password",
    );
  }

  private resetForm(): void {
    this.form?.reset();

    clearFieldState(this.emailInput);
    clearFieldState(this.passwordInput);

    clearElementText(this.emailError);
    clearElementText(this.passwordError);
    clearFormStatus(this.status);

    if (this.passwordInput) {
      this.passwordInput.type = "password";
    }

    this.passwordToggleButton?.classList.add("is-password-hidden");
    this.passwordToggleButton?.setAttribute("aria-label", "Show password");
  }
}

export function initLoginModal(): void {
  const loginModal = new LoginModal();
  loginModal.init();
}
