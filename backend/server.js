const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb://mongo:27017/stockdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Sample Schema
const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number
});

const Product = mongoose.model('Product', ProductSchema);

// Default Route
app.get('/', (req, res) => {
    res.send('Backend API is running 🚀');
});

// GET Products
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();

        // If DB empty, send default data
        if (products.length === 0) {
            return res.json([
                { name: "Product 1", price: 100 },
                { name: "Product 2", price: 200 }
            ]);
        }

        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ADD Product
app.post('/api/products', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE Product
app.delete('/api/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
