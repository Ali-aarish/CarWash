// User controller — Demo (in-memory sample data)

let users = [
  { id: 1, name: "Ahmad Al-Saud", phone: "0551234567", role: "buyer", city: "Riyadh" },
  { id: 2, name: "Noura Al-Fahad", phone: "0567654321", role: "seller", city: "Jeddah" },
  { id: 3, name: "Khalid Al-Otaibi", phone: "0509998877", role: "dealer", city: "Riyadh" },
];

// GET /api/users
exports.getUsers = (req, res) => {
  res.json(users);
};

// POST /api/users  { name, phone, role, city }
exports.addUser = (req, res) => {
  const { name, phone, role, city } = req.body;
  const newUser = { id: users.length + 1, name, phone, role: role || "buyer", city };
  users.push(newUser);
  res.status(201).json(newUser);
};
