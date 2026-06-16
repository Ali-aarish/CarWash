// Dealer controller — Demo (in-memory sample data)

let dealers = [
  { id: 1, name: "Al-Jazira Motors", city: "Riyadh", inventoryCount: 42 },
  { id: 2, name: "Jeddah Auto House", city: "Jeddah", inventoryCount: 28 },
];

// GET /api/dealers
exports.getDealers = (req, res) => {
  res.json(dealers);
};

// POST /api/dealers  { name, city, inventoryCount }
exports.addDealer = (req, res) => {
  const { name, city, inventoryCount } = req.body;
  const newDealer = {
    id: dealers.length + 1,
    name,
    city,
    inventoryCount: inventoryCount || 0,
  };
  dealers.push(newDealer);
  res.status(201).json(newDealer);
};
