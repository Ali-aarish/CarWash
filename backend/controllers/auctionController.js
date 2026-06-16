// Auction controller — Demo (in-memory sample data)

let auctions = [
  { id: 1, listingId: 1, highestBid: 75000, highestBidderId: null, endsAt: "2026-06-20T18:00:00Z", status: "live" },
  { id: 2, listingId: 3, highestBid: 185000, highestBidderId: 1, endsAt: "2026-06-18T15:00:00Z", status: "live" },
];

// Shared store so the bid controller can read/update the same auctions
exports.auctions = auctions;

// GET /api/auctions
exports.getAuctions = (req, res) => {
  res.json(auctions);
};

// GET /api/auctions/:id
exports.getAuction = (req, res) => {
  const auction = auctions.find((a) => a.id === Number(req.params.id));
  if (!auction) return res.status(404).json({ message: "Auction not found" });
  res.json(auction);
};

// POST /api/auctions  { listingId, endsAt }
exports.startAuction = (req, res) => {
  const { listingId, endsAt } = req.body;
  const newAuction = {
    id: auctions.length + 1,
    listingId,
    highestBid: 0,
    highestBidderId: null,
    endsAt,
    status: "live", // live → ended
  };
  auctions.push(newAuction);
  res.status(201).json(newAuction);
};
