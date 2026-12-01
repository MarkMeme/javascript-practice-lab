function trackFor(roomCode) {
  // Switch on roomCode. The information desk sends "desk".
  return "Track pending";
}

// Provided interface: display the track returned for the selected room.
const form = document.querySelector("#guide-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#track").textContent = trackFor(form.elements.room.value);
});
