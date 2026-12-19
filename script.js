const categoryButtons = document.querySelectorAll(".category");
const products = document.querySelectorAll(".product-card");

const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const productsCount = document.getElementById("productsCount");

let selectedCategory = "all";

function filterProducts() {

    let visibleProducts = 0;
    const maxPrice = Number(priceRange.value);

    products.forEach(product => {

        const productCategory = product.dataset.category;
        const productPrice = Number(product.dataset.price);

        const categoryMatch =
            selectedCategory === "all" ||
            selectedCategory === productCategory;

        const priceMatch = productPrice <= maxPrice;

        if (categoryMatch && priceMatch) {
            product.hidden = false;
            visibleProducts++;
        } else {
            product.hidden = true;
        }

    });

    productsCount.textContent =
        `Showing ${visibleProducts} products`;
}

// Category Filter
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});

// Price Filter
priceRange.addEventListener("input", () => {

    priceValue.textContent = `$${priceRange.value}`;

    filterProducts();

});

// Initial Filter
filterProducts();