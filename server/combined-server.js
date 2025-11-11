const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files from client folder
app.use(express.static(path.join(__dirname, '../client')));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/crm_database')
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB error:', err));

// Customer model
const customerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    company: String
}, { timestamps: true });

const Customer = mongoose.model('Customer', customerSchema);

// API Routes
app.get('/api/customers', async (req, res) => {
    try {
        console.log('📥 GET /api/customers');
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/customers', async (req, res) => {
    try {
        console.log('📥 POST /api/customers - Body:', req.body);
        const customer = new Customer(req.body);
        const savedCustomer = await customer.save();
        console.log('✅ Customer saved:', savedCustomer);
        res.status(201).json(savedCustomer);
    } catch (error) {
        console.log('❌ Error:', error.message);
        res.status(400).json({ message: error.message });
    }
});

app.delete('/api/customers/:id', async (req, res) => {
    try {
        console.log('📥 DELETE /api/customers - ID:', req.params.id);
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: 'Customer deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running: http://localhost:${PORT}`);
    console.log('📱 Open your browser to: http://localhost:3000');
});