
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");

// Fetch products
async function loadProducts() {
    const response = await fetch("/api/products");
    const products = await response.json();

    productList.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = `Price: ₹${product.price}`;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(product.id);

        card.append(img, name, price, button);
        productList.appendChild(card);
    });

    loadSellerProducts();
}

// Add product to cart
async function addToCart(id) {
    const response = await fetch("/api/products");
    const products = await response.json();

    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart();
    alert(product.name + " added to cart!");
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Display cart
async function displayCart() {
    const response = await fetch("/api/products");
    const products = await response.json();

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        total += product.price * item.quantity;

        const div = document.createElement("div");
        div.textContent =
            `${product.name} - ₹${product.price} × ${item.quantity}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => {
            cart = cart.filter(p => p.id !== item.id);
            saveCart();
        };

        div.appendChild(remove);
        cartList.appendChild(div);
    });

    document.getElementById("total").textContent = `Total: ₹${total}`;
}

// Checkout
async function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const paymentMethod =
        document.getElementById("paymentMethod").value;

    const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, paymentMethod })
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.message);
        return;
    }

    alert(result.message);

    cart = [];
    saveCart();
    loadOrders();
}

// Display orders
async function loadOrders() {
    const response = await fetch("/api/orders");
    const orders = await response.json();

    const orderList = document.getElementById("orderList");
    orderList.innerHTML = "";

    orders.forEach(order => {
        const div = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = `Order ID: ${order.id}`;

        const details = document.createElement("p");
        details.textContent =
            `Total: ₹${order.total} | Payment: ${order.paymentMethod} | ${order.paymentStatus} | ${order.status}`;

        div.append(heading, details);
        orderList.appendChild(div);
    });
}

// Add or edit product (Seller)
document.getElementById("productForm")
.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("editId").value;

    const product = {
        name: document.getElementById("productName").value,
        price: Number(document.getElementById("productPrice").value),
        image: document.getElementById("productImage").value
    };

    const response = await fetch(
        id ? `/api/products/${id}` : "/api/products",
        {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        alert(result.message);
        return;
    }

    alert(id ? "Product updated!" : "Product added!");

    e.target.reset();
    document.getElementById("editId").value = "";

    loadProducts();
});

// Display seller products
async function loadSellerProducts() {
    const response = await fetch("/api/products");
    const products = await response.json();

    const container = document.getElementById("sellerProducts");
    container.innerHTML = "";

    products.forEach(product => {
        const div = document.createElement("div");
        div.textContent = `${product.name} - ₹${product.price} `;

        const edit = document.createElement("button");
        edit.textContent = "Edit";

        edit.onclick = () => {
            document.getElementById("editId").value = product.id;
            document.getElementById("productName").value = product.name;
            document.getElementById("productPrice").value = product.price;
            document.getElementById("productImage").value = product.image;
        };

        div.appendChild(edit);
        container.appendChild(div);
    });
}

// Initial loading
loadProducts();
displayCart();
loadOrders();
