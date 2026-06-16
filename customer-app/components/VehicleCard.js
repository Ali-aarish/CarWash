// VehicleCard — Demo
// Tile showing a vehicle listing; click to open its detail/auction.
import React from "react";

export default function VehicleCard({ vehicle, onOpen }) {
  return (
    <div
      onClick={() => onOpen(vehicle)}
      style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12, margin: 8, cursor: "pointer" }}
    >
      {/* Title e.g. "Toyota Camry 2022" */}
      <h3 style={{ margin: "0 0 6px" }}>{vehicle.title}</h3>
      <div>{vehicle.make} {vehicle.model} · {vehicle.year}</div>
      {/* Starting price shown in Saudi Riyals */}
      <div style={{ fontWeight: "bold", marginTop: 6 }}>
        Start: SAR {vehicle.startPrice}
      </div>
    </div>
  );
}
