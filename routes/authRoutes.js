const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Login user and return JWT token
// @access  Public

router.post("/register", (req, res) => {
  res.json({ message: "User registered successfully!" });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // 👉 For now we use dummy validation (no database yet)
  if (username === "testuser" && password === "password123") {
    // Generate token
    const token = jwt.sign({ username }, process.env.JWT_SECRET, {
      expiresIn: "1h", // token valid for 1 hour
    });

    return res.json({
      success: true,
      message: "Login successful",
      token: token,
    });
  } else {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }
});

module.exports = router;
