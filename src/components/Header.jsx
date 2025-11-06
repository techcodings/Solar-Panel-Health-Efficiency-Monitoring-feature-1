import React from "react";

export default function Header({ onToggleMenu }) {
  return (
    <div className="header">
      <div className="flex">
        <button className="menu-btn" onClick={onToggleMenu}>
          ☰
        </button>
        <span className="badge">⚡ Solar UI</span>
        <strong>Solar Health & Efficiency Monitoring</strong>
      </div>
      <div className="flex">
        <span className="badge">v0.1</span>
      </div>
    </div>
  );
}
