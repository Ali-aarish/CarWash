// BidBox — Demo
// Number input + button to place a bid (amount in SAR).
import React, { useState } from "react";

export default function BidBox({ onPlaceBid }) {
  const [amount, setAmount] = useState("");

  // Send the typed amount up to the auction screen, then clear the field.
  const submit = () => {
    if (!amount) return;
    onPlaceBid(Number(amount));
    setAmount("");
  };

  return (
    <div style={{ marginTop: 12 }}>
      <input
        type="number"
        value={amount}
        placeholder="Your bid (SAR)"
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: 6 }}
      />
      <button onClick={submit} style={{ marginLeft: 8, padding: "6px 12px" }}>
        Place Bid
      </button>
    </div>
  );
}
