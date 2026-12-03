const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];

const toggleFavorite = (id) => {
  const favorites = getFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  localStorage.setItem("favorites", JSON.stringify(updated));
  return updated;
};

const cardTemplate = (place, isSaved) => `
  <article class="card">
    <img src="${place.image}" alt="${place.name} in ${place.state} State" width="640" height="400" loading="lazy">
    <div class="card-body">
      <h3>${place.name}</h3>
      <p class="meta">${categories[place.category]} in ${place.state} State</p>
      <p>${place.summary}</p>
      <p class="fact"><strong>Did you know?</strong> ${place.fact}</p>
      <button type="button" class="save" data-id="${place.id}" aria-pressed="${isSaved}">
        ${isSaved ? "Saved to my list" : "Save to my list"}
      </button>
    </div>
  </article>`;

const renderCards = (container, places) => {
  const favorites = getFavorites();
  container.innerHTML = places.map((place) => cardTemplate(place, favorites.includes(place.id))).join("");
};
