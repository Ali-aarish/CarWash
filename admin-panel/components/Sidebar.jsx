// Sidebar — Demo
// Left navigation; clicking a link asks App to swap the active page.
import React from "react";

const links = ["Dashboard", "Listings", "Auctions", "Inspections", "Dealers", "Transactions", "Reports"];

export default function Sidebar({ onNavigate }) {
  return (
    <nav className="sidebar">
      <ul>
        {links.map((name) => (
          <li key={name}>
            <a href={`#${name.toLowerCase()}`} onClick={() => onNavigate(name)}>{name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
