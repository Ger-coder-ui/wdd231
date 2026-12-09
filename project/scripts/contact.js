import { setupNavigation, setupFooter } from "./navigation.js";

const form = document.querySelector("form");
const eventType = document.querySelector("#eventType");
const experienceName = document.querySelector("#experienceName");
const params = new URLSearchParams(window.location.search);

const categoryToOption = {
  "Picnic": "Picnic",
  "Décor": "Hotel/room décor",
  "Gifts": "Gift hamper",
  "Catering": "Catering",
  "Small Events": "Small event",
  "Events": "Custom event"
};

function selectEventType(category) {
  if (!category || !eventType) return;
  const optionValue = categoryToOption[category] || category;
  const matchingOption = [...eventType.options].find(
    option => option.value.toLowerCase() === optionValue.toLowerCase()
  );
  if (matchingOption) eventType.value = matchingOption.value;
}

// A service-page link takes priority over a previously viewed experience.
const requestedType = params.get("eventType");
const requestedExperience = params.get("experience");
if (requestedType) selectEventType(requestedType);
if (requestedExperience && experienceName) experienceName.value = requestedExperience;

if (!requestedType) {
  const saved = localStorage.getItem("lastViewedExperience");
  if (saved) {
    try {
      const item = JSON.parse(saved);
      selectEventType(item.category);
      if (item.name && experienceName) experienceName.value = item.name;
    } catch (error) {
      console.warn("Saved experience could not be read.", error);
      localStorage.removeItem("lastViewedExperience");
    }
  }
}

form?.addEventListener("submit", () => {
  localStorage.setItem("lastEnquiryDate", new Date().toISOString());
});

setupNavigation();
setupFooter();
