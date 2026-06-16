// transactionService — Demo
// Fetches settlement transactions.
const BASE_URL = "http://localhost:5000/api";

export async function getTransactions() {
  const res = await fetch(`${BASE_URL}/transactions`);
  return res.json();
}
