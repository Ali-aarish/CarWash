// Chart — Demo
// Tiny div-based bar chart placeholder (no chart library, demo only).
import React from "react";

// Demo bid-volume figures (in SAR thousands) used as bar heights.
const demoData = [
  { label: "Riyadh", value: 120 },
  { label: "Jeddah", value: 90 },
  { label: "Dammam", value: 60 },
  { label: "Mecca", value: 45 },
];

export default function Chart({ data = demoData }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="chart" style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 160 }}>
      {data.map((d) => (
        <div key={d.label} style={{ textAlign: "center" }}>
          {/* Height scaled relative to the largest value in the set. */}
          <div style={{ width: 28, height: `${(d.value / max) * 140}px`, background: "#2d7" }} />
          <small>{d.label}</small>
        </div>
      ))}
    </div>
  );
}
