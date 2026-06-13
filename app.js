const doc = document.documentElement;
const body = document.body;
const header = document.querySelector("[data-header]");
const progress = document.querySelector(".progress");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const reveals = document.querySelectorAll(".reveal");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("figcaption");
const lightboxClose = lightbox?.querySelector(".lightbox-close");

function updateScrollState() {
  const scrollTop = window.scrollY || doc.scrollTop;
  const maxScroll = doc.scrollHeight - window.innerHeight;
  const amount = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  if (progress) {
    progress.style.width = `${amount}%`;
  }

  header?.classList.toggle("is-scrolled", scrollTop > 30);
}

function closeNav() {
  body.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

function openNav() {
  body.classList.add("nav-open");
  navToggle?.setAttribute("aria-expanded", "true");
}

navToggle?.addEventListener("click", () => {
  if (body.classList.contains("nav-open")) {
    closeNav();
  } else {
    openNav();
  }
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNav();
  }
});

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  reveals.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(item);
  });

  window.setTimeout(() => {
    reveals.forEach((item) => item.classList.add("is-visible"));
  }, 1400);
} else {
  reveals.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".work-open").forEach((button) => {
  button.addEventListener("click", () => {
    const full = button.getAttribute("data-full");
    const title = button.getAttribute("data-title") || "Project preview";

    if (!full || !lightbox || !lightboxImage || !lightboxCaption) {
      return;
    }

    lightboxImage.src = full;
    lightboxImage.alt = title;
    lightboxCaption.textContent = title;

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      window.open(full, "_blank", "noopener,noreferrer");
    }
  });
});

lightboxClose?.addEventListener("click", () => {
  lightbox?.close();
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

lightbox?.addEventListener("close", () => {
  if (lightboxImage) {
    lightboxImage.removeAttribute("src");
  }
});
