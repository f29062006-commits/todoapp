import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="hf-search-bar">
      <span className="hf-search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        placeholder="Search your tasks..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search tasks"
      />
      {value && (
        <button
          className="hf-clear-search"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
