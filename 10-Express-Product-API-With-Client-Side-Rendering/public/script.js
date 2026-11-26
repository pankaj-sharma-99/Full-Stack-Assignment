
const productList = document.getElementById("productList");
const productForm = document.getElementById("productForm");

// Fetch and display products
async function displayProducts() {
    try {
        const response = await fetch("/api/products");
        const products = await response.json();

        productList.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = `Price: ₹${product.price}`;

            const rating = document.createElement("p");
            rating.textContent = `Rating: ${product.rating}/5`;

            card.append(name, price, rating);
            productList.appendChild(card);
        });
    } catch (error) {
        productList.textContent = "Unable to load products.";
    }
}

// Add new product
productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const price = Number(document.getElementById("price").value);
    const rating = Number(document.getElementById("rating").value);

    const response = await fetch("/api/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price, rating })
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.message);
        return;
    }

    alert("Product added successfully!");

    productForm.reset();
    displayProducts();
});

// Initial display
displayProducts();
