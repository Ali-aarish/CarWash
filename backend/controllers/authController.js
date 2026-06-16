// Auth controller — Demo (no real password checks, returns a fake token)

let users = [
  { id: 1, name: "Ahmad Al-Saud", phone: "0551234567", role: "buyer" },
  { id: 2, name: "Noura Al-Fahad", phone: "0567654321", role: "seller" },
];

// POST /api/auth/login  { phone }
exports.login = (req, res) => {
  const { phone } = req.body;
  const user = users.find((u) => u.phone === phone) || users[0];
  // Demo token only — NOT secure, just for testing the flow
  res.json({ token: "demo-token-123", user });
};

// POST /api/auth/register  { name, phone, role }
exports.register = (req, res) => {
  const { name, phone, role } = req.body;
  const newUser = { id: users.length + 1, name, phone, role: role || "buyer" }; // buyer / seller / dealer
  users.push(newUser);
  res.status(201).json({ token: "demo-token-123", user: newUser });
};
