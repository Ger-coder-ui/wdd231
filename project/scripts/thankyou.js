import { setupNavigation, setupFooter } from "./navigation.js";

const summary = document.querySelector("#submissionSummary");
const params = new URLSearchParams(window.location.search);

const fields = [
  ["Name", "name"],
  ["Email", "email"],
  ["Phone", "phone"],
  ["Event", "eventType"],
  ["Experience", "experienceName"],
  ["Contact method", "contactMethod"],
  ["Preferred date", "date"],
  ["Guests", "guests"],
  ["Message", "message"],
  ["Updates requested", "updates"]
];

const submittedFields = fields
  .map(([label, key]) => [label, params.get(key)])
  .filter(([, value]) => value);

if (summary) {
  if (submittedFields.length) {
    const fragment = document.createDocumentFragment();
    submittedFields.forEach(([label, value]) => {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = label;
      definition.textContent = value;
      row.append(term, definition);
      fragment.append(row);
    });
    summary.replaceChildren(fragment);
  } else {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = "No enquiry details found";
    definition.textContent = "Please return to the booking page and submit the form.";
    row.append(term, definition);
    summary.replaceChildren(row);
  }
}

setupNavigation();
setupFooter();
