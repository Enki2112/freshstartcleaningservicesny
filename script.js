const serviceDetails = {
  house: {
    title: "House Cleaning",
    copy: "Regular one-time or recurring cleaning to keep your home fresh, tidy, and ready to enjoy.",
    items: ["Kitchen and bathroom refresh", "Dusting, floors, and surfaces", "Flexible weekly or monthly plans"],
  },
  apartment: {
    title: "Apartment Cleaning",
    copy: "Efficient cleaning for apartments, condos, and co-ops with careful attention to high-use areas.",
    items: ["Compact-space friendly visits", "Counters, floors, fixtures, and trash", "Perfect before guests or inspections"],
  },
  deep: {
    title: "Deep Cleaning",
    copy: "A detailed reset for spaces that need extra care, seasonal attention, or a healthier clean.",
    items: ["Detail work around surfaces and fixtures", "Extra focus on buildup and neglected areas", "Great for first-time or seasonal service"],
  },
  move: {
    title: "Move-In / Move-Out Cleaning",
    copy: "Make the space ready for keys, photos, walkthroughs, and new occupants.",
    items: ["Empty-home cleaning", "Cabinets, appliances, bathrooms, and floors", "Move-ready presentation"],
  },
  office: {
    title: "Office Cleaning",
    copy: "Reliable workplace cleaning that keeps desks, shared areas, and client-facing spaces ready.",
    items: ["Workstations and common areas", "Restrooms and break rooms", "After-hours or recurring schedules"],
  },
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();
    document.body.classList.remove("menu-open");
    document.querySelector(".top-nav")?.classList.remove("is-open");
    document.querySelector(".menu-button")?.setAttribute("aria-expanded", "false");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector(".menu-button")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".top-nav");
  const isOpen = button.getAttribute("aria-expanded") === "true";

  button.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    const service = serviceDetails[card.dataset.service];
    if (!service) return;

    document.querySelectorAll(".service-card").forEach((entry) => entry.classList.remove("is-active"));
    card.classList.add("is-active");

    document.querySelector("#service-detail-title").textContent = service.title;
    document.querySelector("#service-detail-copy").textContent = service.copy;
    document.querySelector("#service-detail-list").innerHTML = service.items
      .map((item) => `<li>${item}</li>`)
      .join("");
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
