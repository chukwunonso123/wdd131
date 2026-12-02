// Build the Product Name options from the products array (name = text, id = value)
const productSelect = document.querySelector("#product");

const titleCase = (text) => text.replace(/\b\w/g, (letter) => letter.toUpperCase());

products.forEach((product) => {
  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = titleCase(product.name);
  productSelect.appendChild(option);
});

// A product cannot be installed in the future
const installDate = document.querySelector("#install-date");
const maxDate = new Date();
const pad = (number) => String(number).padStart(2, "0");
installDate.max = `${maxDate.getFullYear()}-${pad(maxDate.getMonth() + 1)}-${pad(maxDate.getDate())}`;
