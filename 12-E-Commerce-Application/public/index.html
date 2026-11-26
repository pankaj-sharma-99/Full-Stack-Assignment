
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// Product data
let products = [
    { id: 1, name: "Laptop", price: 50000, image: "https://placehold.co/300x200?text=Laptop" },
    { id: 2, name: "Smartphone", price: 20000, image: "https://placehold.co/300x200?text=Mobile" },
    { id: 3, name: "Headphones", price: 1500, image: "https://placehold.co/300x200?text=Headphones" },
    { id: 4, name: "Smart Watch", price: 3000, image: "https://placehold.co/300x200?text=Watch" }
];

let orders = [];

// GET - Display all products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// POST - Add product (Seller)
app.post("/api/products", (req, res) => {
    const { name, price, image } = req.body;

    if (!name || typeof price !== "number" || price <= 0) {
        return res.status(400).json({ message: "Invalid product details" });
    }

    const product = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price,
        image: image || "https://placehold.co/300x200?text=Product"
    };

    products.push(product);
    res.status(201).json(product);
});

// PUT - Edit product (Seller)
app.put("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { name, price, image } = req.body;

    if (!name || typeof price !== "number" || price <= 0) {
        return res.status(400).json({ message: "Invalid product details" });
    }

    product.name = name;
    product.price = price;
    product.image = image || product.image;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// POST - Place order
app.post("/api/orders", (req, res) => {
    const { items, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0 ||
        !["UPI", "Card", "Cash on Delivery"].includes(paymentMethod)) {
        return res.status(400).json({ message: "Invalid order details" });
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
        const product = products.find(p => p.id === Number(item.id));
        const quantity = Number(item.quantity);

        if (!product || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ message: "Invalid cart item" });
        }

        total += product.price * quantity;

        orderItems.push({
            name: product.name,
            price: product.price,
            quantity
        });
    }

    const order = {
        id: Date.now(),
        items: orderItems,
        total,
        paymentMethod,
        paymentStatus: paymentMethod === "Cash on Delivery"
            ? "Pending"
            : "Demo Payment Successful",
        status: "Order Placed",
        date: new Date().toLocaleString()
    };

    orders.push(order);

    res.status(201).json({
        message: "Order placed successfully",
        order
    });
});

// GET - Display successful orders
app.get("/api/orders", (req, res) => {
    res.json(orders);
});

// Start server
app.listen(PORT, () => {
    console.log(`E-commerce server running at http://localhost:${PORT}`);
});
