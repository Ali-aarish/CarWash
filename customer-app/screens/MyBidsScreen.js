// MyBidsScreen — Demo
// Lists the bids placed by the current buyer.
import React, { useState, useEffect } from "react";
import { getBids } from "../services/biddingService";

export default function MyBidsScreen() {
  const [bids, setBids] = useState([]);

  // Load this user's bids on mount.
  useEffect(() => {
    getBids().then(setBids).catch(() => setBids([]));
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>My Bids</h2>
      {bids.length === 0 && <p>No bids yet.</p>}
      {bids.map((b) => (
        <div key={b.id} style={{ border: "1px solid #ddd", padding: 8, margin: 6 }}>
          <div>{b.vehicle || "Toyota Camry 2022"}</div>
          <div>Amount: SAR {b.amount}</div>
          <div>Status: {b.status || "active"}</div>
        </div>
      ))}
    </div>
  );
}
