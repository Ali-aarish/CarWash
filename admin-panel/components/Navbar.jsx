// Navbar — Demo
// Top bar showing the app title and the signed-in admin (static demo).
import React from "react";

export default function Navbar({ adminName = "Khalid Al-Otaibi" }) {
  return (
    <header className="navbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span>CarWash Admin 🖥️</span>
      <span>👤 {adminName}</span>
    </header>
  );
}
