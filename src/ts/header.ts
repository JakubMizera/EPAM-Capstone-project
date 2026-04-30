import { MOBILE_BREAKPOINT } from "./constants/breakpoints.constants.js";

export const initMobileMenu = (): void => {
  const header = document.querySelector("header");
  const hamburgerButton = document.querySelector(
    ".hamburger-button",
  ) as HTMLButtonElement | null;
  const navLinks = document.querySelectorAll(".header-bottom .nav-link");

  if (!header || !hamburgerButton) {
    return;
  }

  const closeMenu = (): void => {
    header.classList.remove("is-open");
    hamburgerButton.setAttribute("aria-expanded", "false");
  };

  hamburgerButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    hamburgerButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT) {
      closeMenu();
    }
  });
};
