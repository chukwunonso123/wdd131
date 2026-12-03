const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");
const tripCount = document.querySelector("#trip-count");

const addRow = (term, detail) => {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = detail;
  summary.append(dt, dd);
};

const chosenPlace = destinations.find((item) => item.id === params.get("place"));

if (chosenPlace) {
  const trip = {
    place: chosenPlace,
    date: params.get("travel-date"),
    travelers: Number(params.get("travelers")),
    interests: params.getAll("interest"),
    name: params.get("fullname")
  };

  const trips = JSON.parse(localStorage.getItem("trips")) || [];
  trips.push({ place: trip.place.name, date: trip.date });
  localStorage.setItem("trips", JSON.stringify(trips));
  tripCount.textContent = trips.length;

  message.textContent = `Thank you, ${trip.name}! Your trip idea has been saved on this device.`;
  addRow("Place", trip.place.name);
  addRow("Travel date", trip.date);
  addRow("Travelers", trip.travelers);
  addRow("Interests", trip.interests.length ? trip.interests.join(", ") : "None selected");
  if (params.get("notes")) addRow("Notes", params.get("notes"));
} else {
  const trips = JSON.parse(localStorage.getItem("trips")) || [];
  tripCount.textContent = trips.length;
  message.textContent = "No trip idea was found. Please fill in the Plan a Trip form first.";
}
