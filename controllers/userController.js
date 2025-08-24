// # controller functions (business logic)
// controllers/userController.js
// Business logic for registering, logging in, and fetching profile.
// === MONGO DB USAGE ===
// Uses the User mongoose model to read/write user documents in MongoDB.

const jwt = require('jsonwebtoken');
const User = require('../models/User'); // MongoDB model

function createToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
}

// Register a new user
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.validatedBody || req.body;

    // MONGO DB: check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      const err = new Error('User with this email already exists');
      err.statusCode = 400;
      throw err;
    }

    // MONGO DB: create & save new user document
    const user = new User({ name, email, password });
    await user.save();

    const token = createToken(user);
    res.status(201).json({ message: 'User created', user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err) {
    next(err);
  }
};

// Login existing user
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.validatedBody || req.body;

    // MONGO DB: find user by email
    const user = await User.findOne({ email });
    if (!user) {
      const err = new Error('Invalid email or password');
      err.statusCode = 401;
      throw err;
    }

    // compare password (bcrypt)
    const ok = await user.comparePassword(password);
    if (!ok) {
      const err = new Error('Invalid email or password');
      err.statusCode = 401;
      throw err;
    }

    const token = createToken(user);
    res.json({ message: 'Login successful', token });
  } catch (err) {
    next(err);
  }
};

// Get profile (requires auth middleware to set req.userId)
exports.profile = async (req, res, next) => {
  try {
    const id = req.userId || (req.user && req.user.id);
    if (!id) {
      const err = new Error('Unauthorized');
      err.statusCode = 401;
      throw err;
    }

    // MONGO DB: fetch user by id
    const user = await User.findById(id).select('-password');
    if (!user) {
      const err = new Error('User not found');
      err.statusCode = 404;
      throw err;
    }

    res.json({ user });
  } catch (err) {
    next(err);
  }
};
