const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// Create Customer model directly here to avoid import issues
const customerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    company: String
});
const Customer = mongoose.model('Customer', customerSchema);

// GET all customers
router.get('/', async (req, res) => {
    try {
        console.log('🔄 Fetching customers...');
        const customers = await Customer.find();
        console.log(`✅ Found ${customers.length} customers`);
        res.json(customers);
    } catch (error) {
        console.log('❌ GET Error:', error.message);
        res.status(500).json({ error: error.message });
    }
});

// POST create new customer
router.post('/', async (req, res) => {
    try {
        console.log('📥 Creating customer:', req.body);
        const customer = new Customer(req.body);
        const savedCustomer = await customer.save();
        console.log('✅ Customer saved');
        res.status(201).json(savedCustomer);
    } catch (error) {
        console.log('❌ POST Error:', error.message);
        res.status(400).json({ error: error.message });
    }
});

// DELETE customer
router.delete('/:id', async (req, res) => {
    try {
        console.log('🗑️ Deleting customer:', req.params.id);
        await Customer.findByIdAndDelete(req.params.id);
        console.log('✅ Customer deleted');
        res.json({ message: 'Customer deleted' });
    } catch (error) {
        console.log('❌ DELETE Error:', error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;