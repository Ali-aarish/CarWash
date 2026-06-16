// NotificationsScreen — Demo
// Shows auction/bid notifications for the user.
import React, { useState, useEffect } from "react";

const BASE_URL = "http://localhost:5000/api";

export default function NotificationsScreen() {
  const [items, setItems] = useState([]);

  // Load notifications on mount, falling back to demo messages.
  useEffect(() => {
    fetch(`${BASE_URL}/notifications`)
      .then((r) => r.json())
      .then(setItems)
      .catch(() =>
        setItems([
          { id: 1, message: "You were outbid on Toyota Camry 2022." },
          { id: 2, message: "Khalid raised the bid to SAR 47000 in Jeddah." },
        ])
      );
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>Notifications</h2>
      {items.map((n) => (
        <div key={n.id} style={{ borderBottom: "1px solid #eee", padding: 8 }}>
          {n.message}
        </div>
      ))}
    </div>
  );
}
