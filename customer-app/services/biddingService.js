// biddingService — Demo
// Fetch and place bids on live auctions.
const BASE_URL = "http://localhost:5000/api";

// Get bids. Pass an auctionId to scope to one auction, otherwise list all.
export async function getBids(auctionId) {
  const url = auctionId ? `${BASE_URL}/bids?auctionId=${auctionId}` : `${BASE_URL}/bids`;
  const res = await fetch(url);
  return res.json();
}

// Place a bid { auctionId, bidderId, amount } (amount in SAR).
export async function placeBid(bid) {
  const res = await fetch(`${BASE_URL}/bids`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bid),
  });
  return res.json();
}
