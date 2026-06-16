// ListingsScreen — Demo
// Browse every vehicle currently up for auction.
import React, { useState, useEffect } from "react";
import { getListings } from "../services/apiClient";
import VehicleCard from "../components/VehicleCard";
import VehicleDetailScreen from "./VehicleDetailScreen";

export default function ListingsScreen() {
  const [vehicles, setVehicles] = useState([]);
  const [selected, setSelected] = useState(null);

  // Load all listings on mount.
  useEffect(() => {
    getListings().then(setVehicles).catch(() => setVehicles([]));
  }, []);

  if (selected) {
    return <VehicleDetailScreen id={selected.id} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ padding: 12 }}>
      <h2>All Listings</h2>
      {vehicles.map((v) => (
        <VehicleCard key={v.id} vehicle={v} onOpen={setSelected} />
      ))}
    </div>
  );
}
