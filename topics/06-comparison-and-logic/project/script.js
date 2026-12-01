function canEnter(age, hasTicket, hasStaffPass) {
  // Replace this placeholder with your admission rule.
  return false;
}

// Provided interface: read the controls and display your boolean result.
const entryForm = document.querySelector("#entry-form");
entryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { age, ticket, staff } = entryForm.elements;
  const allowed = canEnter(age.valueAsNumber, ticket.checked, staff.checked);
  document.querySelector("#decision").textContent = allowed ? "Entry allowed" : "Entry denied";
});
