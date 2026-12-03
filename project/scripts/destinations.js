const grid = document.querySelector("#grid");
const statusLine = document.querySelector("#status");
const filterButtons = document.querySelectorAll(".filters button");
const savedCount = document.querySelector("#saved-count");
const searchBox = document.querySelector("#search");

let activeCategory = localStorage.getItem("category") || "all";

const showPlaces = () => {
  const term = searchBox.value.trim().toLowerCase();
  const matches = destinations
    .filter((place) => activeCategory === "all" || place.category === activeCategory)
    .filter((place) => place.name.toLowerCase().includes(term) || place.state.toLowerCase().includes(term));

  if (matches.length === 0) {
    grid.innerHTML = `<p class="empty">No places match your search. Try another name or state.</p>`;
  } else {
    renderCards(grid, matches);
  }
  statusLine.textContent = `Showing ${matches.length} of ${destinations.length} places (${categories[activeCategory]}).`;
  savedCount.textContent = getFavorites().length;

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.category === activeCategory);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    localStorage.setItem("category", activeCategory);
    showPlaces();
  });
});

searchBox.addEventListener("input", showPlaces);

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".save");
  if (button) {
    toggleFavorite(button.dataset.id);
    showPlaces();
  }
});

showPlaces();
