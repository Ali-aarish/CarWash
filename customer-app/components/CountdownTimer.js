// CountdownTimer — Demo
// Counts down the seconds remaining in a live auction.
import React, { useState, useEffect } from "react";

export default function CountdownTimer({ seconds = 60 }) {
  const [remaining, setRemaining] = useState(seconds);

  // Tick down once per second until the auction closes.
  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ fontWeight: "bold", color: remaining > 0 ? "#0a3d62" : "#c0392b" }}>
      {remaining > 0 ? `⏱ ${remaining}s left` : "Auction ended"}
    </div>
  );
}
