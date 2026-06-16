// authService — Demo
// Phone-based login returning a token and user object.
const BASE_URL = "http://localhost:5000/api";

export async function login(phone) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  // Expected demo shape: { token, user: { id, name } }
  return res.json();
}
