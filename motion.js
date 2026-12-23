"use strict";

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      pendingReveals.delete(entry.target);
      observer.unobserve(entry.target);
    }
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -36px 0px"
  });

  const revealSelector = [
    ".hero-photo",
    ".hero-text h1",
    ".hero-text p",
    ".hero-text .actions",
    ".catalog > .wrap > h2",
    ".catalog > .wrap > .lead",
    ".catalog > .wrap > .toolbar",
    ".catalog .grid > li",
    ".order > .wrap > h2",
    ".order li",
    ".footer-row > *"
  ].join(",");
  const observed = new WeakSet();
  const pendingReveals = new Set();

  function prepareReveals() {
    const items = document.querySelectorAll(".catalog .grid > li");
    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
    });

    document.querySelectorAll(revealSelector).forEach((element) => {
      if (observed.has(element)) return;
      observed.add(element);
      element.classList.add("scroll-reveal");
      pendingReveals.add(element);
      observer.observe(element);
    });
  }

  prepareReveals();

  const root = document.getElementById("root");
  if (root) {
    const mutations = new MutationObserver(() => {
      prepareReveals();
      updateProgress();
    });
    mutations.observe(root, { childList: true, subtree: true });
  }

  let framePending = false;
  let previousScrollY = window.scrollY;
  function updateProgress() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;

      if (Math.abs(window.scrollY - previousScrollY) > window.innerHeight * 0.6) {
        for (const element of pendingReveals) {
          const bounds = element.getBoundingClientRect();
          const passed = bounds.bottom < 0;
          const visible = bounds.top < window.innerHeight
            && bounds.left < window.innerWidth
            && bounds.right > 0;
          if (!passed && !visible) continue;
          element.classList.add("is-visible");
          pendingReveals.delete(element);
          observer.unobserve(element);
        }
      }
      previousScrollY = window.scrollY;
      framePending = false;
    });
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
})();
