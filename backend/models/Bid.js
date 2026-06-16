// Bid model — Demo
// Example shape of a single bid placed on an auction.

const BidSchema = {
  id: "Number — unique id",
  auctionId: "Number — auction the bid belongs to",
  bidderId: "Number — user who placed the bid",
  amount: "Number — bid amount in SAR",
  createdAt: "String — ISO timestamp of the bid",
};

module.exports = BidSchema;
