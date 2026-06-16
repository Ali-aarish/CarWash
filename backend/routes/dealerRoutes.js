// Dealer routes — Demo
const express = require("express");
const router = express.Router();
const dealerController = require("../controllers/dealerController");

// GET  /api/dealers  → list all dealers
// POST /api/dealers  → add a dealer
router.get("/", dealerController.getDealers);
router.post("/", dealerController.addDealer);

module.exports = router;
