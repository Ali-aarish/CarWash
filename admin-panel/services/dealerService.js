// dealerService — Demo
// Reads and creates dealer records.
const BASE_URL = "http://localhost:5000/api";

export async function getDealers() {
  const res = await fetch(`${BASE_URL}/dealers`);
  return res.json();
}

export async function addDealer(dealer) {
  const res = await fetch(`${BASE_URL}/dealers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // dealer: { name, city, inventoryCount }
    body: JSON.stringify(dealer),
  });
  return res.json();
}
