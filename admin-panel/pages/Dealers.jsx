// Dealers — Demo
// Lists registered dealers and lets an admin add a new dealer.
import React, { useState, useEffect } from "react";
import { getDealers, addDealer } from "../services/dealerService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "city", label: "City" },
  { key: "inventoryCount", label: "Inventory" },
];

export default function Dealers() {
  const [rows, setRows] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => { getDealers().then(setRows); }, []);

  // Add a demo dealer based in Riyadh.
  async function handleAdd() {
    if (!name.trim()) return;
    const created = await addDealer({ name, city: "Riyadh", inventoryCount: 0 });
    setRows((prev) => [...prev, created]);
    setName("");
  }

  return (
    <div>
      <h2>Dealers</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Noura Motors" />
      <button onClick={handleAdd}>Add Dealer</button>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
