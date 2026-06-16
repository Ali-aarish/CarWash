// App — Demo entry point
// State-based screen switcher (no router) for the CarWash auction app.
import React, { useState } from "react";
import Header from "./components/Header";
import HomeScreen from "./screens/HomeScreen";
import ListingsScreen from "./screens/ListingsScreen";
import MyBidsScreen from "./screens/MyBidsScreen";
import SellVehicleScreen from "./screens/SellVehicleScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ProfileScreen from "./screens/ProfileScreen";

// Map of nav page name → screen component.
const PAGES = {
  Home: HomeScreen,
  Listings: ListingsScreen,
  MyBids: MyBidsScreen,
  Sell: SellVehicleScreen,
  Notifications: NotificationsScreen,
  Profile: ProfileScreen,
};

export default function App() {
  const [page, setPage] = useState("Home");
  const Current = PAGES[page];

  return (
    <div>
      <Header />
      {/* Simple nav: each button switches the active screen. */}
      <nav style={{ padding: 8 }}>
        {Object.keys(PAGES).map((name) => (
          <button key={name} onClick={() => setPage(name)} style={{ margin: 4 }}>
            {name}
          </button>
        ))}
      </nav>
      <Current />
    </div>
  );
}
