import {
  clearFormFieldsState,
  setFormStatus,
  validateEmailField,
  validateRequiredField,
} from "./utility/form-validation.utility.js";

export function initContactFormValidation(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");

  if (!form) {
    return;
  }

  const nameInput = document.querySelector<HTMLInputElement>("#name");
  const emailInput = document.querySelector<HTMLInputElement>("#email");
  const topicInput = document.querySelector<HTMLInputElement>("#topic");
  const messageInput = document.querySelector<HTMLTextAreaElement>("#message");

  const nameError = document.querySelector<HTMLElement>("#name-error");
  const emailError = document.querySelector<HTMLElement>("#email-error");
  const topicError = document.querySelector<HTMLElement>("#topic-error");
  const messageError = document.querySelector<HTMLElement>("#message-error");
  const formStatus = document.querySelector<HTMLElement>("#form-status");

  const validateNameField = (): boolean => {
    return validateRequiredField(nameInput, nameError, "Name");
  };

  const validateEmail = (): boolean => {
    return validateEmailField(emailInput, emailError);
  };

  const validateTopicField = (): boolean => {
    return validateRequiredField(topicInput, topicError, "Topic");
  };

  const validateMessageField = (): boolean => {
    return validateRequiredField(messageInput, messageError, "Message");
  };

  nameInput?.addEventListener("input", validateNameField);
  emailInput?.addEventListener("input", validateEmail);
  topicInput?.addEventListener("input", validateTopicField);
  messageInput?.addEventListener("input", validateMessageField);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateNameField();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopicField();
    const isMessageValid = validateMessageField();

    const isFormValid =
      isNameValid && isEmailValid && isTopicValid && isMessageValid;

    if (!isFormValid) {
      setFormStatus(
        formStatus,
        "Please correct the errors in the form.",
        "error",
      );

      return;
    }

    setFormStatus(
      formStatus,
      "Your message has been sent successfully.",
      "success",
    );

    form.reset();
    clearFormFieldsState(form);
  });
}
