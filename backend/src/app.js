require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

// Route imports 
const authRoutes = require('./routes/authRoutes');
const chartRoutes = require('./routes/chartRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// Health check route, good practice I found online
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'O96 backend',
    time: new Date().toISOString()
  });
});

// Mount feature routes 
app.use('/api/auth', authRoutes);
app.use('/api/charts', chartRoutes);

module.exports = app;
