import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Sensors from "./pages/Sensors";
import Predict from "./pages/Predict";
import Anomalies from "./pages/Anomalies";
import Imagery from "./pages/Imagery";
import Efficiency from "./pages/Efficiency";
import Settings from "./pages/Settings";

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const toggleMenu = () => setMenuOpen((p) => !p);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="layout">
      <Sidebar open={menuOpen} onClose={closeMenu} />
      <div>
        <Header onToggleMenu={toggleMenu} />
        <main className="main" onClick={closeMenu}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sensors" element={<Sensors />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/anomalies" element={<Anomalies />} />
            <Route path="/imagery" element={<Imagery />} />
            <Route path="/efficiency" element={<Efficiency />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
