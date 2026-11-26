
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Sample product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        description: "HP Laptop with 8GB RAM"
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        description: "Samsung Smartphone"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        description: "Wireless Bluetooth Headphones"
    }
];

// GET - Display all products
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// GET - Display product by ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// POST - Add new product
app.post("/products", (req, res) => {
    const { name, price, description } = req.body;

    if (!name || typeof price !== "number" || !description) {
        return res.status(400).json({
            message: "Please provide all product details"
        });
    }

    const newProduct = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// PUT - Update product
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (!name || typeof price !== "number" || !description) {
        return res.status(400).json({
            message: "Please provide all product details"
        });
    }

    product.name = name;
    product.price = price;
    product.description = description;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// DELETE - Delete product
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(index, 1);

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
