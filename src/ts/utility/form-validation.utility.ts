import { FormStatusType } from "../types/form-status.type";

type ValidatableField = HTMLInputElement | HTMLTextAreaElement;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRequiredField(
  field: ValidatableField | null,
  errorElement: HTMLElement | null,
  fieldName: string,
): boolean {
  if (!field || !errorElement) {
    return false;
  }

  const value = field.value.trim();

  if (!value) {
    return setFieldState(field, errorElement, `${fieldName} is required.`);
  }

  return setFieldState(field, errorElement, "");
}

export function validateEmailField(
  field: HTMLInputElement | null,
  errorElement: HTMLElement | null,
): boolean {
  if (!field || !errorElement) {
    return false;
  }

  const value = field.value.trim();

  if (!value) {
    return setFieldState(field, errorElement, "Email address is required.");
  }

  if (!EMAIL_REGEX.test(value)) {
    return setFieldState(
      field,
      errorElement,
      "Please enter a valid email address.",
    );
  }

  return setFieldState(field, errorElement, "");
}

export function validatePasswordField(
  field: HTMLInputElement | null,
  errorElement: HTMLElement | null,
): boolean {
  return validateRequiredField(field, errorElement, "Password");
}

export function validateRatingValue(
  rating: number,
  errorElement: HTMLElement | null,
): boolean {
  if (!errorElement) {
    return false;
  }

  if (rating === 0) {
    errorElement.textContent = "Rating is required.";
    return false;
  }

  errorElement.textContent = "";
  return true;
}

export function setFieldState(
  field: ValidatableField,
  errorElement: HTMLElement,
  message: string,
): boolean {
  if (message) {
    field.classList.add("input-invalid");
    field.classList.remove("input-valid");
    errorElement.textContent = message;

    return false;
  }

  field.classList.remove("input-invalid");
  field.classList.add("input-valid");
  errorElement.textContent = "";

  return true;
}

export function clearFieldState(field: ValidatableField | null): void {
  field?.classList.remove("input-valid", "input-invalid");
}

export function clearFormFieldsState(form: HTMLFormElement): void {
  const fields = form.querySelectorAll<ValidatableField>(
    ".form-input, .form-textarea",
  );

  fields.forEach((field) => {
    clearFieldState(field);
  });
}

export function setFormStatus(
  statusElement: HTMLElement | null,
  message: string,
  type: FormStatusType,
): void {
  if (!statusElement) {
    return;
  }

  statusElement.textContent = message;
  statusElement.classList.remove("success", "error");
  statusElement.classList.add(type);
}

export function clearFormStatus(statusElement: HTMLElement | null): void {
  if (!statusElement) {
    return;
  }

  statusElement.textContent = "";
  statusElement.classList.remove("success", "error");
}

export function clearElementText(element: HTMLElement | null): void {
  if (!element) {
    return;
  }

  element.textContent = "";
}
