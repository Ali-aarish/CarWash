// Auctions — Demo
// Read-only table of auctions with a live/ended status column.
import React, { useState, useEffect } from "react";
import { getAuctions } from "../services/apiClient";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "ID" },
  { key: "listingId", label: "Listing" },
  { key: "highestBid", label: "Highest Bid (SAR)" },
  { key: "status", label: "Status" },
];

export default function Auctions() {
  const [rows, setRows] = useState([]);

  useEffect(() => { getAuctions().then(setRows); }, []);

  return (
    <div>
      <h2>Auctions</h2>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
