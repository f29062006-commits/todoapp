import React from "react";

const FILTERS = ["All", "Active", "Completed"];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="hf-filter-bar" role="tablist" aria-label="Task filters">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          role="tab"
          aria-selected={activeFilter === filter}
          className={`hf-filter-tab ${activeFilter === filter ? "active" : ""}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
