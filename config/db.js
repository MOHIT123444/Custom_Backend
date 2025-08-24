// # mongoose connection logic
// config/db.js
// Connect to MongoDB with mongoose.
// === MONGO DB USAGE ===
// This file establishes the connection to MongoDB using MONGODB_URI from .env.
// Other parts of the app (models/controllers) use mongoose models once this is connected.

// 

// config/db.js (safe: skip connect when no MONGODB_URI present)
const mongoose = require('mongoose');

const DEFAULT_LOCAL_URI = 'mongodb://localhost:27017/hackathon_db';
const MAX_ATTEMPTS = 5;
const RETRY_DELAY_MS = 2000;

async function _connectWithRetry(uri, attempt = 1) {
  try {
    await mongoose.connect(uri);
    console.log(`🟢 MongoDB connected (${uri.startsWith('mongodb+srv') ? 'Atlas (SRV)' : 'Local/URI'})`);
    return;
  } catch (err) {
    console.warn(`MongoDB connection attempt ${attempt} failed: ${err.message}`);
    if (attempt >= MAX_ATTEMPTS) {
      console.error('Reached max MongoDB connection attempts. Giving up.');
      throw err;
    }
    console.log(`Retrying in ${RETRY_DELAY_MS}ms... (${attempt + 1}/${MAX_ATTEMPTS})`);
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    return _connectWithRetry(uri, attempt + 1);
  }
}

module.exports = async function connectDB() {
  const rawUri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();

  // If MONGODB_URI is not provided, skip connecting to DB so the server can start
  if (!rawUri) {
    console.log('⚠️  MONGODB_URI not found in .env. Skipping DB connection (server will still run).');
    return Promise.resolve();
  }

  const uri = rawUri || DEFAULT_LOCAL_URI;
  const safeLogUri = uri.replace(/\/\/(.*?:).*@/, '//<user>:<password>@');
  console.log('Attempting to connect to MongoDB:', safeLogUri);

  await _connectWithRetry(uri);

  mongoose.connection.on('disconnected', () => console.warn('⚠️  MongoDB disconnected'));
  mongoose.connection.on('reconnected', () => console.log('🔁 MongoDB reconnected'));
};
