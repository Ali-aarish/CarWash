// Inspections — Demo
// Vehicle inspection results pulled from the backend.
import React, { useState, useEffect } from "react";
import DataTable from "../components/DataTable";

const BASE_URL = "http://localhost:5000/api";

const columns = [
  { key: "id", label: "ID" },
  { key: "listingId", label: "Listing" },
  { key: "result", label: "Result" },
  { key: "notes", label: "Notes" },
];

export default function Inspections() {
  const [rows, setRows] = useState([]);

  // GET /inspections on mount.
  useEffect(() => {
    fetch(`${BASE_URL}/inspections`).then((res) => res.json()).then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <div>
      <h2>Inspections</h2>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
