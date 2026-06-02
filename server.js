// 1. Import Dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 2. Import the Database Model
const Coffee = require('./models/Coffee');

// 3. Initialize Express
const app = express();
app.use(cors());

// Middleware: Allows Express to read JSON data sent from Postman
app.use(express.json());

// 4. Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB Atlas successfully!'))
    .catch((err) => console.error('❌ MongoDB connection error:', err));

// ==========================================
// 5. CRUD API ROUTES
// ==========================================

// CREATE (POST) - Add a new coffee to the database
app.post('/api/coffees', async (req, res) => {
    try {
        const newCoffee = new Coffee(req.body);
        const savedCoffee = await newCoffee.save();
        res.status(201).json(savedCoffee);
    } catch (error) {
        res.status(400).json({ message: "Failed to add coffee", error: error.message });
    }
});

// READ (GET) - Get all coffees from the database
app.get('/api/coffees', async (req, res) => {
    try {
        const coffees = await Coffee.find();
        res.status(200).json(coffees);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching coffees", error: error.message });
    }
});

// READ ONE (GET) - Get a single coffee by its ID
app.get('/api/coffees/:id', async (req, res) => {
    try {
        const coffee = await Coffee.findById(req.params.id);
        if (!coffee) {
            return res.status(404).json({ message: "Coffee not found!" });
        }
        res.status(200).json(coffee);
    } catch (error) {
        res.status(500).json({ message: "Invalid ID format or Server Error", error: error.message });
    }
});

// UPDATE (PUT) - Update an existing coffee by its ID
app.put('/api/coffees/:id', async (req, res) => {
    try {
        const updatedCoffee = await Coffee.findByIdAndUpdate(
    req.params.id, 
    req.body, 
    { returnDocument: 'after', runValidators: true }
);
        if (!updatedCoffee) {
            return res.status(404).json({ message: "Coffee not found to update!" });
        }
        res.status(200).json(updatedCoffee);
    } catch (error) {
        res.status(400).json({ message: "Failed to update coffee", error: error.message });
    }
});

// DELETE (DELETE) - Remove a coffee by its ID
app.delete('/api/coffees/:id', async (req, res) => {
    try {
        const deletedCoffee = await Coffee.findByIdAndDelete(req.params.id);
        if (!deletedCoffee) {
            return res.status(404).json({ message: "Coffee not found to delete!" });
        }
        res.status(200).json({ message: "Coffee deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete coffee", error: error.message });
    }
});

// ==========================================
// 6. Start the Server
// ==========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 API running on http://localhost:${PORT}`);
});