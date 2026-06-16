// SellVehicleScreen — Demo
// Form for sellers to list a vehicle for auction.
import React, { useState } from "react";
import { addListing } from "../services/listingService";

export default function SellVehicleScreen() {
  // Pre-filled with a Saudi-flavoured sample listing.
  const [form, setForm] = useState({
    title: "Nissan Patrol 2023",
    make: "Nissan",
    model: "Patrol",
    year: 2023,
    startPrice: 45000,
  });
  const [done, setDone] = useState(false);

  // Update a single field in the form.
  const change = (k, v) => setForm({ ...form, [k]: v });

  // Submit the listing (sellerId 2 is the demo seller).
  const submit = async () => {
    await addListing({ ...form, sellerId: 2 }).catch(() => {});
    setDone(true);
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Sell Your Vehicle</h2>
      <input value={form.title} placeholder="Title" onChange={(e) => change("title", e.target.value)} /><br />
      <input value={form.make} placeholder="Make" onChange={(e) => change("make", e.target.value)} /><br />
      <input value={form.model} placeholder="Model" onChange={(e) => change("model", e.target.value)} /><br />
      <input value={form.year} placeholder="Year" onChange={(e) => change("year", e.target.value)} /><br />
      <input value={form.startPrice} placeholder="Start Price (SAR)" onChange={(e) => change("startPrice", e.target.value)} /><br />
      <button onClick={submit} style={{ marginTop: 8, padding: "8px 14px" }}>List for Auction</button>
      {done && <p>✅ Listing submitted!</p>}
    </div>
  );
}
