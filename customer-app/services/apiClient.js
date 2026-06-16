// apiClient — Demo
// Fetches vehicle listings from the CarWash auction backend.
const BASE_URL = "http://localhost:5000/api";

// Get all vehicle listings available for auction.
export async function getListings() {
  const res = await fetch(`${BASE_URL}/listings`);
  return res.json();
}

// Get a single vehicle listing by its id.
export async function getListing(id) {
  const res = await fetch(`${BASE_URL}/listings/${id}`);
  return res.json();
}
