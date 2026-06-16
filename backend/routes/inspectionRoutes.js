// Inspection routes — Demo
const express = require("express");
const router = express.Router();
const inspectionController = require("../controllers/inspectionController");

// GET  /api/inspections  → list all inspections
// POST /api/inspections  → add an inspection result
router.get("/", inspectionController.getInspections);
router.post("/", inspectionController.addInspection);

module.exports = router;
