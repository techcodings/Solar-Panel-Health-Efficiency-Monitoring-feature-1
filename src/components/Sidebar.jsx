import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="logo">⚡ Solar UI</div>
        <nav className="nav" onClick={onClose}>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/sensors">Sensor Ingest</NavLink>
          <NavLink to="/predict">Daily Output</NavLink>
          <NavLink to="/anomalies">Fault Detection</NavLink>
          <NavLink to="/imagery">Imagery Indices</NavLink>
          <NavLink to="/efficiency">Efficiency Heatmap</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </aside>
      {open && <div className="backdrop" onClick={onClose}></div>}
    </>
  );
}
