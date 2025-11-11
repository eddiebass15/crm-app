const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = 3000;

// SIMPLE CORS - NO external cors package needed
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/crm_database')
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB error:', err));

// Import routes
const customersRouter = require('./routes/customers');
app.use('/api/customers', customersRouter);

// Basic test route
app.get('/', (req, res) => {
    res.json({ message: 'Server is working' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});