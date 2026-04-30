export type PaginationRange = {
  startItem: number;
  endItem: number;
  totalItems: number;
};

type RenderPaginationOptions = {
  container: HTMLElement;
  currentPage: number;
  totalPages: number;
  onPageChange: (pageNumber: number) => void;
};

export function getTotalPages(
  itemsCount: number,
  itemsPerPage: number,
): number {
  return Math.ceil(itemsCount / itemsPerPage);
}

export function getPaginatedItems<T>(
  items: T[],
  currentPage: number,
  itemsPerPage: number,
): T[] {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return items.slice(startIndex, endIndex);
}

export function getPaginationRange(
  itemsCount: number,
  currentPage: number,
  itemsPerPage: number,
): PaginationRange {
  if (itemsCount === 0) {
    return {
      startItem: 0,
      endItem: 0,
      totalItems: 0,
    };
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, itemsCount);

  return {
    startItem,
    endItem,
    totalItems: itemsCount,
  };
}

export function renderPagination(options: RenderPaginationOptions): void {
  const { container, currentPage, totalPages, onPageChange } = options;

  container.innerHTML = "";

  if (totalPages <= 1) {
    return;
  }

  const prevButton = createPaginationNavButton({
    text: "Prev",
    disabled: currentPage === 1,
    onClick: () => {
      onPageChange(currentPage - 1);
    },
  });

  container.append(prevButton);

  for (let page = 1; page <= totalPages; page += 1) {
    const pageButton = createPaginationPageButton({
      pageNumber: page,
      isActive: page === currentPage,
      onClick: () => {
        onPageChange(page);
      },
    });

    container.append(pageButton);
  }

  const nextButton = createPaginationNavButton({
    text: "Next",
    disabled: currentPage === totalPages,
    onClick: () => {
      onPageChange(currentPage + 1);
    },
  });

  container.append(nextButton);
}

function createPaginationPageButton(options: {
  pageNumber: number;
  isActive: boolean;
  onClick: () => void;
}): HTMLButtonElement {
  const { pageNumber, isActive, onClick } = options;

  const button = document.createElement("button");
  button.classList.add("catalog-pagination-button");
  button.textContent = String(pageNumber);

  if (isActive) {
    button.classList.add("is-active");
  }

  button.addEventListener("click", onClick);

  return button;
}

function createPaginationNavButton(options: {
  text: string;
  disabled: boolean;
  onClick: () => void;
}): HTMLButtonElement {
  const { text, disabled, onClick } = options;

  const button = document.createElement("button");
  button.classList.add("catalog-pagination-nav");
  button.textContent = text;
  button.disabled = disabled;

  button.addEventListener("click", () => {
    if (disabled) {
      return;
    }

    onClick();
  });

  return button;
}
