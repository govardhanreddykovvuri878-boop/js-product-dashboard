let allProducts = [];

const productContainer = document.getElementById("products");
const loader = document.getElementById("loader");
const error = document.getElementById("error");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

// Fetch data
async function getData() {
  loader.style.display = "block";

  try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    allProducts = data;
    displayProducts(data);

    loader.style.display = "none";
  } catch (err) {
    loader.style.display = "none";
    error.innerText = "Error loading data";
  }
}

getData();

// Display products
function displayProducts(products) {
  productContainer.innerHTML = "";

  products.forEach(p => {
    let card = document.createElement("div");
    card.className = "card";

    let title = p.title.slice(0, 20);
    let desc = p.description.slice(0, 60);

    card.innerHTML = `
      <img src="${p.image}">
      <h3>${title}</h3>
      <p>${desc}</p>
      <button>₹ ${p.price}</button>
      <button onclick="viewDetails('${p.title}', '${p.description}')">View More</button>
    `;

    productContainer.appendChild(card);
  });
}

// Search
searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();

  let filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

// Category filter
categorySelect.addEventListener("change", () => {
  let value = categorySelect.value;

  if (value === "all") {
    displayProducts(allProducts);
  } else {
    let filtered = allProducts.filter(p => p.category === value);
    displayProducts(filtered);
  }
});

// Sorting
function sortLow() {
  let sorted = [...allProducts].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
}

function sortHigh() {
  let sorted = [...allProducts].sort((a, b) => b.price - a.price);
  displayProducts(sorted);
}

// View details
function viewDetails(title, desc) {
  alert(title + "\n\n" + desc);
}