// listingService — Demo
// Create new vehicle listings for sellers.
const BASE_URL = "http://localhost:5000/api";

// Post a new vehicle listing { title, make, model, year, startPrice, sellerId }.
export async function addListing(listing) {
  const res = await fetch(`${BASE_URL}/listings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(listing),
  });
  return res.json();
}
