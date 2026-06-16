// Listings — Demo
// Lists vehicle listings and lets an admin add a new one.
import React, { useState, useEffect } from "react";
import { getListings } from "../services/apiClient";
import { addListing } from "../services/listingService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "ID" },
  { key: "title", label: "Title" },
  { key: "make", label: "Make" },
  { key: "model", label: "Model" },
  { key: "year", label: "Year" },
  { key: "startPrice", label: "Start Price (SAR)" },
];

export default function Listings() {
  const [rows, setRows] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => { getListings().then(setRows); }, []);

  // Post a demo listing then append the returned record to the table.
  async function handleAdd() {
    if (!title.trim()) return;
    const created = await addListing({ title, make: "Toyota", model: "Camry", year: 2022, startPrice: 75000, sellerId: 1 });
    setRows((prev) => [...prev, created]);
    setTitle("");
  }

  return (
    <div>
      <h2>Listings</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Toyota Camry 2022" />
      <button onClick={handleAdd}>Add Listing</button>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
