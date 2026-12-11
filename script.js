"use strict";

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const compactScreen = window.matchMedia("(max-width: 760px)");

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

const lightbox = document.querySelector(".lightbox");
const galleryPhotos = [...document.querySelectorAll(".gallery-photo")];
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
const closeGallery = lightbox.querySelector(".lightbox-close");
let activePhoto = 0;
let galleryOpener = null;

function showPhoto(index) {
  activePhoto = (index + galleryPhotos.length) % galleryPhotos.length;
  const photo = galleryPhotos[activePhoto];
  lightboxImage.src = photo.href;
  lightboxImage.alt = photo.querySelector("img").alt;
  lightboxCaption.textContent = photo.dataset.caption;
}

if (typeof lightbox.showModal === "function") {
  galleryPhotos.forEach((photo, index) => {
    photo.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      galleryOpener = photo;
      showPhoto(index);
      lightbox.showModal();
      closeGallery.focus();
    });
  });
  closeGallery.addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox-previous").addEventListener("click", () => showPhoto(activePhoto - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
  lightbox.addEventListener("close", () => galleryOpener?.focus());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
    if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target !== lightbox) return;
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  });
}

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
