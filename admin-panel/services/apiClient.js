// apiClient — Demo
// Shared fetch helpers for the core read endpoints.
const BASE_URL = "http://localhost:5000/api";

export async function getListings() {
  const res = await fetch(`${BASE_URL}/listings`);
  return res.json();
}

export async function getAuctions() {
  const res = await fetch(`${BASE_URL}/auctions`);
  return res.json();
}

export async function getTransactions() {
  const res = await fetch(`${BASE_URL}/transactions`);
  return res.json();
}
