// Dashboard — Demo
// Loads listings/auctions/transactions and shows simple stat-cards.
import React, { useState, useEffect } from "react";
import { getListings, getAuctions, getTransactions } from "../services/apiClient";

export default function Dashboard() {
  const [listings, setListings] = useState([]);
  const [auctions, setAuctions] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Fetch each list once on mount.
  useEffect(() => {
    getListings().then(setListings);
    getAuctions().then(setAuctions);
    getTransactions().then(setTransactions);
  }, []);

  // Count of auctions currently live for a quick KPI.
  const liveAuctions = auctions.filter((a) => a.status === "live").length;

  return (
    <div>
      <h2>Overview</h2>
      <div className="stat-cards" style={{ display: "flex", gap: 16 }}>
        <div className="stat-card">Listings: {listings.length}</div>
        <div className="stat-card">Auctions: {auctions.length} ({liveAuctions} live)</div>
        <div className="stat-card">Transactions: {transactions.length}</div>
      </div>
    </div>
  );
}
