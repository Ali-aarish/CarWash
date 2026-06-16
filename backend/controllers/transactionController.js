// Transaction controller — Demo (in-memory sample data)

let transactions = [
  { id: 1, auctionId: 2, buyerId: 1, amount: 185000, status: "pending" },
];

// GET /api/transactions
exports.getTransactions = (req, res) => {
  res.json(transactions);
};

// POST /api/transactions  { auctionId, buyerId, amount }
exports.createTransaction = (req, res) => {
  const { auctionId, buyerId, amount } = req.body;
  const newTransaction = {
    id: transactions.length + 1,
    auctionId,
    buyerId,
    amount, // final amount in SAR
    status: "pending", // pending → paid → completed
  };
  transactions.push(newTransaction);
  res.status(201).json(newTransaction);
};
