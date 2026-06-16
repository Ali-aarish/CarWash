// Socket util — Demo
// Placeholder for real-time live bidding (e.g. Socket.IO).
// In the demo it just logs events instead of pushing live updates.

function emitNewBid(auctionId, bid) {
  console.log(`🔨 (demo) Auction ${auctionId} new highest bid`, bid);
  // Real app: io.to(auctionId).emit("newBid", bid);
}

module.exports = { emitNewBid };
