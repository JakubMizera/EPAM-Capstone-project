import {
  DESKTOP_BREAKPOINT,
  MOBILE_BREAKPOINT,
  TABLET_BREAKPOINT,
} from "./constants/breakpoints.constants.js";

class ProductCarousel {
  private visibleItems = 1;
  private currentIndex = 0;

  private isTransitioning = false;
  private isDragging = false;

  private startX = 0;
  private currentTranslate = 0;
  private prevTranslate = 0;
  private activePointerId: number | null = null;

  private originalItems: HTMLElement[] = [];
  private allItems: HTMLElement[] = [];

  constructor(
    private readonly list: HTMLElement,
    private readonly viewport: HTMLElement,
  ) {
    this.visibleItems = this.getVisibleItems();

    this.originalItems = Array.from(
      this.list.querySelectorAll(".carousel-item"),
    ).filter((item) => {
      return !item.classList.contains("clone");
    }) as HTMLElement[];

    this.currentIndex = this.visibleItems;
  }

  init(): void {
    if (this.originalItems.length === 0) {
      return;
    }

    this.bindEvents();
    this.viewport.style.cursor = "grab";

    this.rebuildCarousel();
  }

  private bindEvents(): void {
    this.list.addEventListener("transitionend", (event) => {
      this.handleTransitionEnd(event);
    });

    this.viewport.addEventListener("pointerdown", (event) => {
      this.handlePointerDown(event);
    });

    this.viewport.addEventListener("pointermove", (event) => {
      this.handlePointerMove(event);
    });

    this.viewport.addEventListener("pointerup", (event) => {
      this.handlePointerUp(event);
    });

    this.viewport.addEventListener("pointercancel", (event) => {
      this.handlePointerCancel(event);
    });

    this.viewport.addEventListener("lostpointercapture", () => {
      this.finishDrag();
    });

    window.addEventListener("resize", () => {
      this.handleResize();
    });
  }

  private getVisibleItems(): number {
    const windowWidth = window.innerWidth;

    if (windowWidth <= MOBILE_BREAKPOINT) {
      return 1;
    }

    if (windowWidth <= TABLET_BREAKPOINT) {
      return 2;
    }

    if (windowWidth <= DESKTOP_BREAKPOINT) {
      return 3;
    }

    return 4;
  }

  private getGap(): number {
    const styles = window.getComputedStyle(this.list);

    return parseFloat(styles.gap || "0");
  }

  private getItemWidth(): number {
    const gap = this.getGap();

    return (
      (this.viewport.clientWidth - gap * (this.visibleItems - 1)) /
      this.visibleItems
    );
  }

  private getStep(): number {
    return this.getItemWidth() + this.getGap();
  }

  private removeClones(): void {
    const clones = Array.from(
      this.list.querySelectorAll(".carousel-item.clone"),
    );

    clones.forEach((clone) => {
      clone.remove();
    });
  }

  private createClones(): void {
    this.removeClones();

    const currentOriginalItems = Array.from(
      this.list.querySelectorAll(".carousel-item"),
    ).filter((item) => {
      return !item.classList.contains("clone");
    }) as HTMLElement[];

    const clonesAtStart = currentOriginalItems
      .slice(-this.visibleItems)
      .map((item) => {
        const clone = item.cloneNode(true) as HTMLElement;
        clone.classList.add("clone");

        return clone;
      });

    const clonesAtEnd = currentOriginalItems
      .slice(0, this.visibleItems)
      .map((item) => {
        const clone = item.cloneNode(true) as HTMLElement;
        clone.classList.add("clone");

        return clone;
      });

    clonesAtStart.reverse().forEach((clone) => {
      this.list.prepend(clone);
    });

    clonesAtEnd.forEach((clone) => {
      this.list.append(clone);
    });
  }

  private applyBackgrounds(): void {
    const items = Array.from(
      this.list.querySelectorAll(".carousel-item"),
    ) as HTMLElement[];

    items.forEach((item) => {
      const imageName = item.dataset.image;

      const backgroundLayer =
        item.querySelector<HTMLElement>(".carousel-item-bg");

      if (!imageName || !backgroundLayer) {
        return;
      }

      backgroundLayer.style.backgroundImage = `url("../../src/assets/images/Homepage/${imageName}")`;
    });
  }

  private updateSizes(): void {
    const itemWidth = this.getItemWidth();

    this.allItems = Array.from(
      this.list.querySelectorAll(".carousel-item"),
    ) as HTMLElement[];

    this.allItems.forEach((item) => {
      item.style.flex = `0 0 ${itemWidth}px`;
    });
  }

  private setTranslate(value: number): void {
    this.list.style.transform = `translateX(${value}px)`;
  }

  private setPosition(withAnimation = true): void {
    const step = this.getStep();
    const offset = -(this.currentIndex * step);

    this.list.style.transition = withAnimation
      ? "transform 0.5s ease-in-out"
      : "none";

    this.setTranslate(offset);

    this.prevTranslate = offset;
    this.currentTranslate = offset;
  }

  private handlePointerDown(event: PointerEvent): void {
    if (this.isTransitioning) {
      return;
    }

    this.isDragging = true;
    this.activePointerId = event.pointerId;
    this.startX = event.clientX;

    this.list.style.transition = "none";
    this.viewport.style.cursor = "grabbing";
    document.body.style.userSelect = "none";

    this.viewport.setPointerCapture(event.pointerId);
  }

  private handlePointerMove(event: PointerEvent): void {
    if (!this.isDragging) {
      return;
    }

    if (this.activePointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - this.startX;

    this.currentTranslate = this.prevTranslate + deltaX;

    this.setTranslate(this.currentTranslate);
  }

  private handlePointerUp(event: PointerEvent): void {
    if (this.activePointerId !== event.pointerId) {
      return;
    }

    this.finishDrag();
  }

  private handlePointerCancel(event: PointerEvent): void {
    if (this.activePointerId !== event.pointerId) {
      return;
    }

    this.finishDrag();
  }

  private finishDrag(): void {
    if (!this.isDragging) {
      return;
    }

    this.isDragging = false;
    this.activePointerId = null;

    this.viewport.style.cursor = "grab";
    document.body.style.userSelect = "";

    const movedBy = this.currentTranslate - this.prevTranslate;
    const step = this.getStep();
    const threshold = step / 4;

    if (Math.abs(movedBy) < threshold) {
      this.setPosition(true);
      return;
    }

    const rawMovedSlides = Math.round(Math.abs(movedBy) / step);
    const maxSlidesPerDrag = this.visibleItems;
    const movedSlides = Math.min(maxSlidesPerDrag, Math.max(1, rawMovedSlides));

    if (movedBy < 0) {
      this.currentIndex += movedSlides;
    } else {
      this.currentIndex -= movedSlides;
    }

    this.isTransitioning = true;
    this.setPosition(true);
  }

  private handleTransitionEnd(event: TransitionEvent): void {
    if (event.target !== this.list) {
      return;
    }

    const originalsCount = this.originalItems.length;

    if (this.currentIndex >= originalsCount + this.visibleItems) {
      this.currentIndex = this.visibleItems;
      this.setPosition(false);
    }

    if (this.currentIndex < this.visibleItems) {
      this.currentIndex = originalsCount + this.currentIndex;
      this.setPosition(false);
    }

    this.isTransitioning = false;
  }

  private handleResize(): void {
    const newVisibleItems = this.getVisibleItems();

    if (newVisibleItems !== this.visibleItems) {
      this.rebuildCarousel();
      return;
    }

    this.updateSizes();
    this.setPosition(false);
  }

  private rebuildCarousel(): void {
    this.visibleItems = this.getVisibleItems();

    this.createClones();
    this.applyBackgrounds();

    this.allItems = Array.from(
      this.list.querySelectorAll(".carousel-item"),
    ) as HTMLElement[];

    this.currentIndex = this.visibleItems;
    this.isTransitioning = false;
    this.isDragging = false;
    this.activePointerId = null;

    this.updateSizes();
    this.setPosition(false);
  }
}

export function initCarousel(): void {
  const list = document.querySelector<HTMLElement>(".product-carousel-list");
  const viewport = document.querySelector<HTMLElement>(".carousel-viewport");

  if (!list || !viewport) {
    return;
  }

  const carousel = new ProductCarousel(list, viewport);
  carousel.init();
}
