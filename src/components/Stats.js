import React from "react";

export default function Stats({ total, completed, pending }) {
  const items = [
    { label: "Total", value: total, className: "hf-stat-total", icon: "💞" },
    { label: "Completed", value: completed, className: "hf-stat-completed", icon: "💖" },
    { label: "Pending", value: pending, className: "hf-stat-pending", icon: "🤍" },
  ];

  return (
    <div className="hf-stats-grid">
      {items.map((item) => (
        <div className={`hf-stat-card ${item.className}`} key={item.label}>
          <span className="hf-stat-icon">{item.icon}</span>
          <div>
            <p className="hf-stat-value">{item.value}</p>
            <p className="hf-stat-label">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
