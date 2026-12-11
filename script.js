"use strict";

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const compactScreen = window.matchMedia("(max-width: 880px)");

function setMenu(open) {
  siteNav.dataset.collapsed = String(!open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuButton.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}

function syncMenu() {
  menuButton.hidden = !compactScreen.matches;
  setMenu(!compactScreen.matches);
}

syncMenu();
compactScreen.addEventListener("change", syncMenu);
menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
siteNav.addEventListener("click", (event) => {
  if (compactScreen.matches && event.target.closest("a")) {
    const target = document.querySelector(event.target.closest("a").hash);
    setMenu(false);
    target?.setAttribute("tabindex", "-1");
    target?.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && compactScreen.matches && siteNav.dataset.collapsed === "false") {
    setMenu(false);
    menuButton.focus();
  }
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-entering");
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
}
