// Read what the form sent in the URL (the form uses method="get")
const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");
const counter = document.querySelector("#review-count");

const addRow = (term, detail) => {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = detail;
  summary.append(dt, dd);
};

if (params.has("product")) {
  // Count this review in localStorage (only when the page was reached from the form)
  let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
  reviewCount += 1;
  localStorage.setItem("reviewCount", reviewCount);
  counter.textContent = reviewCount;

  const product = products.find((item) => item.id === params.get("product"));
  const rating = Number(params.get("rating"));
  const features = params.getAll("features");

  addRow("Product", product ? product.name.replace(/\b\w/g, (c) => c.toUpperCase()) : params.get("product"));
  addRow("Overall rating", `${"\u2605".repeat(rating)}${"\u2606".repeat(5 - rating)} (${rating} of 5)`);
  addRow("Installed on", params.get("install-date"));
  addRow("Useful features", features.length ? features.join(", ") : "None selected");
  if (params.get("review")) addRow("Your review", params.get("review"));
  if (params.get("username")) addRow("Name", params.get("username"));
} else {
  message.textContent = "No review was found. Please complete the review form first.";
  counter.textContent = Number(localStorage.getItem("reviewCount")) || 0;
}
