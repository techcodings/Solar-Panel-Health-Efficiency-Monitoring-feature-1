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

      <div className="flex" style={{ gap: "1rem", alignItems: "center" }}>
        {/* Version badge */}
        <span className="badge">v0.1</span>

        {/* ✅ Back to Portal button */}
        <a
          href="https://energy-verse-portal.netlify.app/?feature=1"
          className="btn-back"
          style={{
            padding: "4px 6px",
            backgroundColor: "#caff37",
            color: "#000",
            borderRadius: "5px",
            fontWeight: "600",
            textDecoration: "none",
            boxShadow: "0 0 8px rgba(186,255,55,0.5)",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 12px rgba(186,255,55,0.8)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 8px rgba(186,255,55,0.5)")}
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
