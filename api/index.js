const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

let cachedDb = null;

async function connectToDatabase() {
  if (cachedDb) {
    return cachedDb;
  }
  const db = await mongoose.connect(MONGODB_URI);
  cachedDb = db;
  return db;
}

// Model
const FranchiseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Franchise = mongoose.models.Franchise || mongoose.model('Franchise', FranchiseSchema);

// Routes
app.post('/api/franchise', async (req, res) => {
  try {
    await connectToDatabase();
    const submission = new Franchise(req.body);
    await submission.save();
    res.status(201).json({ success: true, data: submission });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.get('/api/franchise', async (req, res) => {
  try {
    await connectToDatabase();
    const submissions = await Franchise.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: submissions });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = app;
