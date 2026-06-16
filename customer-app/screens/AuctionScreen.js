// AuctionScreen — Demo
// Live auction: shows highest bid, a countdown, and a bid box.
import React, { useState } from "react";
import { placeBid } from "../services/biddingService";
import BidBox from "../components/BidBox";
import CountdownTimer from "../components/CountdownTimer";

export default function AuctionScreen({ auctionId, vehicle, onBack }) {
  // Seed the highest bid from the vehicle's starting price (demo state).
  const [highest, setHighest] = useState(vehicle ? vehicle.startPrice : 45000);

  // Place a bid: only accept amounts above the current highest.
  const onPlaceBid = async (amount) => {
    if (amount <= highest) {
      alert("Bid must beat the current highest of SAR " + highest);
      return;
    }
    setHighest(amount);
    // bidderId 1 is the demo logged-in buyer (Ahmad).
    await placeBid({ auctionId, bidderId: 1, amount }).catch(() => {});
  };

  return (
    <div style={{ padding: 12 }}>
      <button onClick={onBack}>← Back</button>
      <h2>Live Auction · {vehicle ? vehicle.title : "Vehicle"}</h2>
      <CountdownTimer seconds={60} />
      <p style={{ fontSize: 20 }}>Highest bid: <b>SAR {highest}</b></p>
      <BidBox onPlaceBid={onPlaceBid} />
    </div>
  );
}
