// Inspection controller — Demo (in-memory sample data)

let inspections = [
  { id: 1, listingId: 1, result: "pass", notes: "Clean history, minor scratches" },
  { id: 2, listingId: 3, result: "pass", notes: "Excellent condition, full service record" },
];

// GET /api/inspections
exports.getInspections = (req, res) => {
  res.json(inspections);
};

// POST /api/inspections  { listingId, result, notes }
exports.addInspection = (req, res) => {
  const { listingId, result, notes } = req.body;
  const newInspection = {
    id: inspections.length + 1,
    listingId,
    result, // pass / fail
    notes,
  };
  inspections.push(newInspection);
  res.status(201).json(newInspection);
};
