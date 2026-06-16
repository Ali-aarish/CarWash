// Reports — Demo
// Static/computed demo metrics plus a placeholder bar chart.
import React from "react";
import Chart from "../components/Chart";

// Hard-coded demo figures (SAR) for the reports view.
const stats = [
  { label: "Gross Sales", value: "SAR 1,250,000" },
  { label: "Avg. Sale Price", value: "SAR 68,500" },
  { label: "Cars Sold", value: 182 },
  { label: "Active Dealers", value: 24 },
];

export default function Reports() {
  return (
    <div>
      <h2>Reports</h2>
      <div className="stat-cards" style={{ display: "flex", gap: 16 }}>
        {stats.map((s) => (
          <div key={s.label} className="stat-card">{s.label}: {s.value}</div>
        ))}
      </div>
      <h3>Bid Volume by City</h3>
      <Chart />
    </div>
  );
}
