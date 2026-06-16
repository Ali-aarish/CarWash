// Bid routes — Demo
const express = require("express");
const router = express.Router();
const bidController = require("../controllers/bidController");

// GET  /api/bids?auctionId=  → bids (optionally filtered by auction)
// POST /api/bids             → place a bid (must beat current highest)
router.get("/", bidController.getBids);
router.post("/", bidController.placeBid);

module.exports = router;
