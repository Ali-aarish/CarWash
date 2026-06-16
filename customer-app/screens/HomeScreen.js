// HomeScreen — Demo
// Landing screen: loads listings and shows a few featured vehicles.
import React, { useState, useEffect } from "react";
import { getListings } from "../services/apiClient";
import VehicleCard from "../components/VehicleCard";
import VehicleDetailScreen from "./VehicleDetailScreen";

export default function HomeScreen() {
  const [vehicles, setVehicles] = useState([]);
  const [selected, setSelected] = useState(null);

  // Fetch listings once on mount.
  useEffect(() => {
    getListings().then(setVehicles).catch(() => setVehicles([]));
  }, []);

  // Drilled into a vehicle: show its detail screen instead.
  if (selected) {
    return <VehicleDetailScreen id={selected.id} onBack={() => setSelected(null)} />;
  }

  // Feature just the first three listings on the home screen.
  const featured = vehicles.slice(0, 3);

  return (
    <div style={{ padding: 12 }}>
      <h2>Featured Auctions in Riyadh</h2>
      {featured.map((v) => (
        <VehicleCard key={v.id} vehicle={v} onOpen={setSelected} />
      ))}
    </div>
  );
}
