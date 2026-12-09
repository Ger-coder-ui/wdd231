import { setupNavigation, setupFooter } from "./navigation.js";

const featured = document.querySelector("#featuredExperiences");

async function getExperiences() {
  try {
    const response = await fetch("data/experiences.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Experience data must be an array.");
    return data;
  } catch (error) {
    console.error("Could not load experiences:", error);
    return [];
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function imageForCategory(category) {
  const images = {
    "Picnic": "images/picnic-category.webp",
    "Décor": "images/decor-category.webp",
    "Gifts": "images/gift-category.webp",
    "Catering": "images/catering-category.webp",
    "Small Events": "images/small-events-category.webp",
    "Events": "images/hero-picnic.webp"
  };
  return images[category] || "images/hero-picnic.webp";
}

function rememberPreferredExperience(experience) {
  localStorage.setItem("preferredExperience", JSON.stringify({
    name: experience.name,
    category: experience.category,
    savedAt: new Date().toISOString()
  }));
}

function createExperienceCard(experience) {
  const category = escapeHTML(experience.category);
  const name = escapeHTML(experience.name);
  const description = escapeHTML(experience.description);
  const price = escapeHTML(experience.price);
  const duration = escapeHTML(experience.duration);
  const query = new URLSearchParams({ eventType: experience.category, experience: experience.name });
  return `
    <article class="service-card">
      <img class="experience-image" src="${imageForCategory(experience.category)}" alt="${name} example photograph" loading="lazy" width="600" height="800">
      <span class="tag">${category}</span>
      <h3>${name}</h3>
      <p>${description}</p>
      <p class="price">${price}</p>
      <p class="mini-note">Typical duration: ${duration}</p>
      <a class="button secondary" href="contact.html?${query.toString()}" data-experience="${name}">Enquire</a>
    </article>
  `;
}

async function displayFeatured() {
  if (!featured) return;
  const experiences = await getExperiences();
  const preferred = localStorage.getItem("preferredExperience");

  const selected = ["Picnic", "Décor", "Catering", "Gifts"]
    .map(category => experiences.find(item => item.category === category))
    .filter(Boolean);

  if (!selected.length) {
    featured.textContent = "Our experiences are temporarily unavailable. Please visit the services page later.";
    return;
  }
  featured.innerHTML = selected.map(createExperienceCard).join("");

  featured.querySelectorAll("[data-experience]").forEach(link => {
    link.addEventListener("click", () => {
      const item = experiences.find(exp => exp.name === link.dataset.experience);
      if (item) rememberPreferredExperience(item);
    });
  });

  if (preferred) {
    try {
      const saved = JSON.parse(preferred);
      if (saved?.name) {
        const note = document.createElement("p");
        note.className = "mini-note";
        note.textContent = `Your saved interest: ${saved.name}.`;
        featured.parentElement.insertBefore(note, featured);
      }
    } catch (error) {
      console.warn("Saved preferred experience could not be read.", error);
      localStorage.removeItem("preferredExperience");
    }
  }
}

setupNavigation();
setupFooter();
displayFeatured();
