function readingBadge(books) {
  // Use conditions to choose one badge for this count.
  return "Badge pending";
}

// Provided interface: submit a count to check your rule.
const form = document.querySelector("#badge-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#badge").textContent = readingBadge(form.elements.books.valueAsNumber);
});
