type UpdateFilterDropdownOptions = {
  dropdownButton: HTMLButtonElement | null;
  optionButtons: NodeListOf<HTMLButtonElement>;
  selectedButton: HTMLButtonElement;
  selectedValue: string;
  defaultValue: string;
  defaultText: string;
  activeText: string;
};

type ResetFilterDropdownOptions = {
  dropdownButton: HTMLButtonElement | null;
  optionButtons: NodeListOf<HTMLButtonElement>;
  defaultText: string;
  defaultValue?: string;
  getOptionValue: (button: HTMLButtonElement) => string | undefined;
};

const SELECTED_CLASS = "is-selected";
const ACTIVE_CLASS = "is-active";

export function updateFilterDropdownView(
  options: UpdateFilterDropdownOptions,
): void {
  const {
    dropdownButton,
    optionButtons,
    selectedButton,
    selectedValue,
    defaultValue,
    defaultText,
    activeText,
  } = options;

  optionButtons.forEach((button) => {
    button.classList.remove(SELECTED_CLASS);
  });

  selectedButton.classList.add(SELECTED_CLASS);

  if (!dropdownButton) {
    return;
  }

  if (selectedValue === defaultValue) {
    dropdownButton.textContent = defaultText;
    dropdownButton.classList.remove(ACTIVE_CLASS);
    return;
  }

  dropdownButton.textContent = activeText;
  dropdownButton.classList.add(ACTIVE_CLASS);
}

export function resetFilterDropdownView(
  options: ResetFilterDropdownOptions,
): void {
  const {
    dropdownButton,
    optionButtons,
    defaultText,
    defaultValue = "",
    getOptionValue,
  } = options;

  optionButtons.forEach((button) => {
    button.classList.remove(SELECTED_CLASS);

    if (getOptionValue(button) === defaultValue) {
      button.classList.add(SELECTED_CLASS);
    }
  });

  if (!dropdownButton) {
    return;
  }

  dropdownButton.textContent = defaultText;
  dropdownButton.classList.remove(ACTIVE_CLASS);
}
