// Auction model — Demo
// Example shape of a live auction tied to a listing.

const AuctionSchema = {
  id: "Number — unique id",
  listingId: "Number — listing being auctioned",
  highestBid: "Number — current highest bid in SAR",
  highestBidderId: "Number — user holding the highest bid (null if none)",
  endsAt: "String — ISO date/time when the auction ends",
  status: "String — live / ended",
};

module.exports = AuctionSchema;
