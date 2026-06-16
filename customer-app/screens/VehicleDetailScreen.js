// VehicleDetailScreen — Demo
// Shows one vehicle and lets the user jump into its live auction.
import React, { useState, useEffect } from "react";
import { getListing } from "../services/apiClient";
import AuctionScreen from "./AuctionScreen";

export default function VehicleDetailScreen({ id, onBack }) {
  const [vehicle, setVehicle] = useState(null);
  const [auctionOpen, setAuctionOpen] = useState(false);

  // Load the chosen listing's details.
  useEffect(() => {
    getListing(id).then(setVehicle).catch(() => setVehicle(null));
  }, [id]);

  // Find the auction tied to this listing (demo: auctionId mirrors listing id).
  if (auctionOpen) {
    return <AuctionScreen auctionId={id} vehicle={vehicle} onBack={() => setAuctionOpen(false)} />;
  }

  if (!vehicle) return <div style={{ padding: 12 }}>Loading vehicle…</div>;

  return (
    <div style={{ padding: 12 }}>
      <button onClick={onBack}>← Back</button>
      <h2>{vehicle.title}</h2>
      <p>{vehicle.make} {vehicle.model} · {vehicle.year}</p>
      <p>Starting price: SAR {vehicle.startPrice}</p>
      <button onClick={() => setAuctionOpen(true)} style={{ padding: "8px 14px" }}>
        Enter Live Auction
      </button>
    </div>
  );
}
