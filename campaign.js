"use strict";

(() => {
  const deadline = new Date(2026, 11, 31, 12, 0, 0).getTime();
  const dialog = document.querySelector("#year-end-dialog");
  const openButton = document.querySelector("[data-open-promo]");
  const closeButton = document.querySelector("[data-close-promo]");
  const days = document.querySelector("[data-countdown-days]");
  const hours = document.querySelector("[data-countdown-hours]");
  const minutes = document.querySelector("[data-countdown-minutes]");
  const seconds = document.querySelector("[data-countdown-seconds]");
  const countdown = document.querySelector(".year-end-countdown");
  const deals = document.querySelector("[data-countdown-deals]");
  const expired = document.querySelector("[data-countdown-expired]");
  let timer;

  if (!dialog || !openButton || !closeButton || !days || !hours || !minutes || !seconds || !countdown || !deals || !expired) {
    throw new Error("Os elementos da campanha de fim de ano não foram encontrados.");
  }

  function updateCountdown() {
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      countdown.hidden = true;
      deals.hidden = true;
      expired.hidden = false;
      openButton.hidden = true;
      window.clearInterval(timer);
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    seconds.textContent = String(totalSeconds % 60).padStart(2, "0");
  }

  openButton.addEventListener("click", () => dialog.showModal());
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelectorAll("[data-promo-link]").forEach((link) => {
    link.addEventListener("click", () => dialog.close());
  });

  updateCountdown();
  if (deadline > Date.now()) dialog.showModal();
  timer = window.setInterval(updateCountdown, 1000);
})();
