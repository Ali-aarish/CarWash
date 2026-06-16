// listingService — Demo
// Creates a new vehicle listing.
const BASE_URL = "http://localhost:5000/api";

export async function addListing(listing) {
  const res = await fetch(`${BASE_URL}/listings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // listing: { title, make, model, year, startPrice, sellerId }
    body: JSON.stringify(listing),
  });
  return res.json();
}
