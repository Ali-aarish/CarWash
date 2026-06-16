// Listing routes — Demo
const express = require("express");
const router = express.Router();
const listingController = require("../controllers/listingController");

// GET  /api/listings      → list all vehicle listings
// GET  /api/listings/:id  → one listing
// POST /api/listings      → add a new listing
router.get("/", listingController.getListings);
router.get("/:id", listingController.getListing);
router.post("/", listingController.addListing);

module.exports = router;
