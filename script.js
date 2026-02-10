document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const filterButtons = document.querySelectorAll(".quick-filters button");
  let allProducts = [];

  function renderProducts(products) {
    grid.innerHTML = "";

    products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      card.innerHTML = `
        <div class="product-image-container">
          <div class="wishlist-icon">Add</div>
          <img src="${product.image1}" alt="${product.name}" class="img-main">
          <img src="${product.image2}" alt="${product.name}" class="img-hover">
        </div>
        <div class="product-info">
          <div class="brand-name">${product.brand}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-price">$${product.price}</div>
        </div>
      `;

      grid.appendChild(card);
    });
  }

  fetch("products.json")
    .then((r) => r.json())
    .then((data) => {
      allProducts = data;
      renderProducts(allProducts);
    });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.textContent;
      if (category === "All") {
        renderProducts(allProducts);
      } else {
        const filtered = allProducts.filter((p) => p.category === category);
        renderProducts(filtered);
      }
    });
  });
});
