// ProfileScreen — Demo
// Static demo profile for the logged-in buyer.
import React from "react";

export default function ProfileScreen() {
  // Demo user: Ahmad, a buyer based in Riyadh.
  const user = { name: "Ahmad", city: "Riyadh", role: "buyer", phone: "+966500000000" };

  return (
    <div style={{ padding: 12 }}>
      <h2>My Profile</h2>
      <p>Name: {user.name}</p>
      <p>City: {user.city}</p>
      <p>Role: {user.role}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
