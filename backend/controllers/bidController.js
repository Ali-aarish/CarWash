// Bid controller — Demo (in-memory sample data)

const { auctions } = require("./auctionController");
const { emitNewBid } = require("../utils/socket");
const { minNextBid } = require("../utils/helpers");

let bids = [
  { id: 1, auctionId: 2, bidderId: 1, amount: 185000, createdAt: "2026-06-15T10:00:00Z" },
];

// GET /api/bids?auctionId=  (optional filter)
exports.getBids = (req, res) => {
  const { auctionId } = req.query;
  if (auctionId) {
    return res.json(bids.filter((b) => b.auctionId === Number(auctionId)));
  }
  res.json(bids);
};

// POST /api/bids  { auctionId, bidderId, amount } — must beat current highest
exports.placeBid = (req, res) => {
  const { auctionId, bidderId, amount } = req.body;
  const auction = auctions.find((a) => a.id === Number(auctionId));
  if (!auction) return res.status(404).json({ message: "Auction not found" });

  // New bid must beat the current highest by the minimum step
  if (amount < minNextBid(auction.highestBid)) {
    return res.status(400).json({ message: `Bid must be at least ${minNextBid(auction.highestBid)} SAR` });
  }

  const newBid = {
    id: bids.length + 1,
    auctionId: Number(auctionId),
    bidderId,
    amount,
    createdAt: new Date().toISOString(),
  };
  bids.push(newBid);

  // Update the auction's highest bid + holder
  auction.highestBid = amount;
  auction.highestBidderId = bidderId;

  // Notify live bidders (demo: just logs)
  emitNewBid(auctionId, newBid);

  res.status(201).json(newBid);
};
