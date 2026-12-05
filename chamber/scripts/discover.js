
import { places } from "../data/discover.mjs";

// DISPLAY DISCOVER CARDS
const discoverContainer = document.querySelector("#discoverContainer");

places.forEach((place, index) => {
    const card = document.createElement("article");

    card.classList.add("discover-card", `area${index + 1}`);

    card.innerHTML = `
        <h2>${place.name}</h2>

        <figure>
            <img src="${place.image}"
                 alt="${place.name}"
                 loading="lazy"
                 width="300"
                 height="200">
        </figure>

        <address>${place.address}</address>

        <p>${place.description}</p>

        <button type="button" class="learn-more">
            Learn More
        </button>
    `;

    discoverContainer.appendChild(card);
});

// LEARN MORE BUTTONS
document.querySelectorAll(".learn-more").forEach((button, index) => {
    button.addEventListener("click", () => {
        const place = places[index];

        const search = encodeURIComponent(
            `${place.name}, ${place.address}`
        );

        window.open(
            `https://www.google.com/maps/search/?api=1&query=${search}`,
            "_blank",
            "noopener,noreferrer"
        );
    });
});

// LAST VISIT MESSAGE
const visitMessage = document.querySelector("#visitMessage");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (!lastVisit) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const difference = currentVisit - Number(lastVisit);

    const oneDay = 1000 * 60 * 60 * 24;

    if (difference < oneDay) {
        visitMessage.textContent =
            "Back so soon! Awesome!";
    } else {
        const days = Math.floor(difference / oneDay);

        const dayText = days === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${days} ${dayText} ago.`;
    }
}

// SAVE CURRENT VISIT
localStorage.setItem("lastVisit", currentVisit);

// FOOTER INFORMATION
document.querySelector("#year").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;
