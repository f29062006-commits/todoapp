import React from "react";

export default function Header({ darkMode, onToggleTheme }) {
  return (
    <header className="hf-header">
      <div className="hf-brand">
        <span className="hf-logo" aria-hidden="true">
          💗
        </span>
        <div>
          <h1>HeartFlow</h1>
          <p className="hf-subtitle">Plan your day with love</p>
        </div>
      </div>

      <button
        className="hf-theme-toggle"
        onClick={onToggleTheme}
        aria-label="Toggle dark mode"
        title="Toggle dark / light mode"
      >
        {darkMode ? "🌙" : "☀️"}
      </button>
    </header>
  );
}
