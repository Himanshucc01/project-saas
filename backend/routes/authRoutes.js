const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Register Route
// POST /api/auth/register
router.post("/register", registerUser);

// Login Route
// POST /api/auth/login
router.post("/login", loginUser);

// Get Current User
// GET /api/auth/me
router.get("/me", protect, getCurrentUser);

module.exports = router;
