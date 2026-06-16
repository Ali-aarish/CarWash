// Transactions — Demo
// Settlement table with pending/paid/completed status.
import React, { useState, useEffect } from "react";
import { getTransactions } from "../services/transactionService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "ID" },
  { key: "auctionId", label: "Auction" },
  { key: "buyerId", label: "Buyer" },
  { key: "amount", label: "Amount (SAR)" },
  { key: "status", label: "Status" },
];

export default function Transactions() {
  const [rows, setRows] = useState([]);

  useEffect(() => { getTransactions().then(setRows); }, []);

  return (
    <div>
      <h2>Transactions</h2>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
