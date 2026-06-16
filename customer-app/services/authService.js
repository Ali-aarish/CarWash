// authService — Demo
// Phone-based auth for CarWash buyers/sellers/dealers.
const BASE_URL = "http://localhost:5000/api";

// Log in with a Saudi phone number, returns { token, user }.
export async function login(phone) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  return res.json();
}

// Register a new account. role is "buyer", "seller" or "dealer".
export async function register(name, phone, role) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, role }),
  });
  return res.json();
}
