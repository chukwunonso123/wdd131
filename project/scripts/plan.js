const placeSelect = document.querySelector("#place");
const travelDate = document.querySelector("#travel-date");
const dateMessage = document.querySelector("#date-message");
const planForm = document.querySelector("#plan-form");

placeSelect.innerHTML += destinations
  .map((place) => `<option value="${place.id}">${place.name} (${place.state})</option>`)
  .join("");

const todayText = new Date().toISOString().split("T")[0];
travelDate.min = todayText;

travelDate.addEventListener("change", () => {
  if (travelDate.value && travelDate.value < todayText) {
    dateMessage.textContent = `Please choose ${todayText} or a later date.`;
  } else {
    dateMessage.textContent = "";
  }
});

planForm.addEventListener("submit", (event) => {
  if (travelDate.value < todayText) {
    event.preventDefault();
    dateMessage.textContent = `Please choose ${todayText} or a later date.`;
    travelDate.focus();
  }
});
