// Auction routes — Demo
const express = require("express");
const router = express.Router();
const auctionController = require("../controllers/auctionController");

// GET  /api/auctions      → list all auctions
// GET  /api/auctions/:id  → one auction
// POST /api/auctions      → start an auction for a listing
router.get("/", auctionController.getAuctions);
router.get("/:id", auctionController.getAuction);
router.post("/", auctionController.startAuction);

module.exports = router;
