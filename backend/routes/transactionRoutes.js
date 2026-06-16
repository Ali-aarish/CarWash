// Transaction routes — Demo
const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");

// GET  /api/transactions  → list all transactions
// POST /api/transactions  → create a transaction for a won auction
router.get("/", transactionController.getTransactions);
router.post("/", transactionController.createTransaction);

module.exports = router;
