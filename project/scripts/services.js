import { setupNavigation, setupFooter } from "./navigation.js";

const grid = document.querySelector("#experienceGrid");
const filters = document.querySelector("#filters");
const modal = document.querySelector("#experienceModal");
const modalTitle = document.querySelector("#modalTitle");
const modalContent = document.querySelector("#modalContent");
const modalClose = document.querySelector("#modalClose");

let experiences = [];
let activeCategory = "All";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function imageForExperience(item) {
  const images = {
    "Picnic": "images/picnic-category.webp",
    "Décor": "images/decor-category.webp",
    "Gifts": "images/gift-category.webp",
    "Catering": "images/catering-category.webp",
    "Small Events": "images/small-events-category.webp",
    "Events": "images/hero-picnic.webp"
  };
  return images[item.category] || "images/hero-picnic.webp";
}

async function loadExperiences() {
  try {
    const response = await fetch("data/experiences.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Experience data must be an array.");
    experiences = data;
    buildFilters();
    renderExperiences(experiences);
  } catch (error) {
    console.error("Experience data could not be loaded:", error);
    if (grid) grid.innerHTML = `<div class="notice"><strong>Sorry.</strong> We could not load the experiences right now. Please try again.</div>`;
  }
}

function buildFilters() {
  if (!filters) return;
  const categories = ["All", ...new Set(experiences.map(item => item.category))];
  filters.innerHTML = categories.map(category => `
    <button class="filter-button ${category === "All" ? "active" : ""}" type="button" data-category="${escapeHTML(category)}" aria-pressed="${category === "All"}">
      ${escapeHTML(category)}
    </button>
  `).join("");

  filters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      filters.querySelectorAll("button").forEach(btn => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      const filtered = activeCategory === "All"
        ? experiences
        : experiences.filter(item => item.category === activeCategory);
      renderExperiences(filtered);
    });
  });
}

function renderExperiences(items) {
  if (!grid) return;
  if (!items.length) {
    grid.textContent = "No experiences found in this category.";
    return;
  }

  grid.innerHTML = items.map(item => {
    const name = escapeHTML(item.name);
    const category = escapeHTML(item.category);
    const description = escapeHTML(item.description);
    const price = escapeHTML(item.price);
    const duration = escapeHTML(item.duration);
    const params = new URLSearchParams({ eventType: item.category, experience: item.name });
    return `
      <article class="service-card experience-card">
        <img class="experience-image" src="${imageForExperience(item)}" alt="${name} example photograph" loading="lazy" width="600" height="800">
        <div class="experience-body">
          <span class="tag">${category}</span>
          <h3>${name}</h3>
          <p>${description}</p>
          <p><strong class="price">${price}</strong> · ${duration}</p>
          <div class="card-actions">
            <button class="small-button details-button" type="button" data-id="${Number(item.id)}">View details</button>
            <a class="small-button" href="contact.html?${params.toString()}">Enquire</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".details-button").forEach(button => {
    button.addEventListener("click", () => openExperience(Number(button.dataset.id)));
  });
}

function openExperience(id) {
  const item = experiences.find(experience => experience.id === id);
  if (!item || !modal || !modalTitle || !modalContent) return;

  localStorage.setItem("lastViewedExperience", JSON.stringify(item));
  modalTitle.textContent = item.name;
  const details = document.createElement("div");
  const category = document.createElement("p");
  category.className = "tag";
  category.textContent = item.category;
  const description = document.createElement("p");
  description.textContent = item.description;
  const list = document.createElement("dl");
  list.className = "summary-list";
  [["Package price", item.price], ["Typical duration", item.duration], ["Category", item.category], ["Experience", item.name]].forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    row.append(term, definition);
    list.append(row);
  });
  const link = document.createElement("a");
  link.className = "button";
  const params = new URLSearchParams({ eventType: item.category, experience: item.name });
  link.href = `contact.html?${params.toString()}`;
  link.textContent = "Ask about this experience";
  details.append(category, description, list, link);
  modalContent.replaceChildren(details);
  modal.showModal();
  document.body.classList.add("modal-open");
  modalClose?.focus();
}

function closeModal() {
  if (modal?.open) modal.close();
  document.body.classList.remove("modal-open");
}

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));

// Gallery buttons use textContent and image properties rather than HTML string injection.
document.querySelectorAll("[data-gallery-title]").forEach(card => {
  card.addEventListener("click", () => {
    if (!modal || !modalTitle || !modalContent) return;
    modalTitle.textContent = card.dataset.galleryTitle;
    const image = document.createElement("img");
    image.src = card.dataset.galleryImage;
    image.alt = card.querySelector("img")?.alt || card.dataset.galleryTitle;
    image.loading = "lazy";
    image.width = 600;
    image.height = 800;
    image.className = "modal-image";
    const description = document.createElement("p");
    description.textContent = card.dataset.galleryDescription;
    modalContent.replaceChildren(image, description);
    modal.showModal();
    document.body.classList.add("modal-open");
    modalClose?.focus();
  });
});

setupNavigation();
setupFooter();
loadExperiences();
