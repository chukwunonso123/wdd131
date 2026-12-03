const featuredGrid = document.querySelector("#featured");
const factBox = document.querySelector("#fact-text");
const factButton = document.querySelector("#new-fact");
const homeSaved = document.querySelector("#saved-count");

renderCards(featuredGrid, destinations.filter((place) => ["zuma-rock", "erin-ijesha", "osun-osogbo"].includes(place.id)));

const showFact = (index) => {
  const place = destinations[index];
  factBox.textContent = `${place.name}: ${place.fact}`;
};

let factIndex = new Date().getDate() % destinations.length;
showFact(factIndex);

factButton.addEventListener("click", () => {
  factIndex = (factIndex + 1) % destinations.length;
  showFact(factIndex);
});

featuredGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".save");
  if (button) {
    toggleFavorite(button.dataset.id);
    renderCards(featuredGrid, destinations.filter((place) => ["zuma-rock", "erin-ijesha", "osun-osogbo"].includes(place.id)));
    homeSaved.textContent = getFavorites().length;
  }
});

homeSaved.textContent = getFavorites().length;
