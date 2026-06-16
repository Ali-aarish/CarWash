// Auth routes — Demo
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// POST /api/auth/login     → demo login {phone}
// POST /api/auth/register  → register {name,phone,role}
router.post("/login", authController.login);
router.post("/register", authController.register);

module.exports = router;
