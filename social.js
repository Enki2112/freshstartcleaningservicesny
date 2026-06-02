document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll(".stripe-deposit-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.dataset.placeholderLink !== "true") return;

    event.preventDefault();
    const note = document.querySelector(".deposit-note");
    if (note) {
      note.textContent = "Stripe deposit link needs to be configured before accepting payments.";
    }
  });
});
