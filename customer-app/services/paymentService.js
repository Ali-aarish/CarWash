// paymentService — Demo
// Settle a won auction by creating a transaction.
const BASE_URL = "http://localhost:5000/api";

// Create a transaction { auctionId, buyerId, amount } (amount in SAR).
export async function createTransaction(tx) {
  const res = await fetch(`${BASE_URL}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tx),
  });
  return res.json();
}
