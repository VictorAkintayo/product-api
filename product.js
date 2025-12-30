
const express = require('express');
const app = express();

app.use(express.json());
const port = 3000;

let products = [];

// Create product
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || typeof price !== 'number' || price < 0) {
        return res.status(400).send('Invalid product data');
    }

    if (products.find(p => p.name === name)) {
        return res.status(400).send('Product with this name already exists');
    }

    const id = products.length
        ? Math.max(...products.map(p => p.id)) + 1
        : 1;

    const product = { id, name, price };
    products.push(product);

    res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
    res.json(products);
});

// Get product by ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).send('Product not found');
    }

    res.json(product);
});

// Update product
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).send('Product not found');
    }

    const { name, price } = req.body;

    if (name) {
        const exists = products.find(p => p.name === name && p.id !== product.id);
        if (exists) {
            return res.status(400).send('Product with this name already exists');
        }
        product.name = name;
    }

    if (price !== undefined) {
        if (typeof price !== 'number' || price < 0) {
            return res.status(400).send('Invalid price');
        }
        product.price = price;
    }

    res.json(product);
});

// Delete product
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).send('Product not found');
    }

    products.splice(index, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

