
const products = document.querySelectorAll(".product-card");
const categoryInputs = document.querySelectorAll('input[name="category"]');
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const productsCount = document.getElementById("productsCount");
const noProducts = document.getElementById("noProducts");

function filterProducts() {
    const selectedCategory = document.querySelector(
        'input[name="category"]:checked'
    ).value;

    const maxPrice = Number(priceRange.value);

    let visibleCount = 0;

    products.forEach(product => {
        const category = product.dataset.category;
        const price = Number(product.dataset.price);

        const categoryMatch =
            selectedCategory === "all" || category === selectedCategory;

        const priceMatch = price <= maxPrice;

        if (categoryMatch && priceMatch) {
            product.style.display = "block";
            visibleCount++;
        } else {
            product.style.display = "none";
        }
    });

    productsCount.textContent = visibleCount;
    noProducts.style.display = visibleCount === 0 ? "block" : "none";
}

categoryInputs.forEach(input => {
    input.addEventListener("change", filterProducts);
});

priceRange.addEventListener("input", () => {
    priceValue.textContent = "$" + priceRange.value;
    filterProducts();
});

filterProducts();
