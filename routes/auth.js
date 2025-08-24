// routes/auth.js
const express = require("express");
const router = express.Router();

// test route
router.get("/test", (req, res) => {
  res.json({ msg: "Auth route working fine!" });
});

module.exports = router;
