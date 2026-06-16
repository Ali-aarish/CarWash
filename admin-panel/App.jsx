// App — Demo
// Root admin shell: sidebar swaps the active page via useState (no router).
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Listings from "./pages/Listings";
import Auctions from "./pages/Auctions";
import Inspections from "./pages/Inspections";
import Dealers from "./pages/Dealers";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";

// Map page names to their components for quick lookup.
const pages = { Dashboard, Listings, Auctions, Inspections, Dealers, Transactions, Reports };

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const Page = pages[page];
  return (
    <div style={{ display: "flex" }}>
      <Sidebar onNavigate={setPage} />
      <main style={{ flex: 1, padding: 16 }}>
        <Navbar />
        <h1>CarWash Admin 🖥️</h1>
        <Page />
      </main>
    </div>
  );
}
