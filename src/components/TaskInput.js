import React, { useState } from "react";

const PRIORITIES = ["Low", "Medium", "High"];

export default function TaskInput({ onAddTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddTask(trimmed, priority);
    setText("");
    setPriority("Medium");
  };

  return (
    <form className="hf-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="hf-task-input"
        placeholder="Add something close to your heart..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="New task"
      />

      <select
        className="hf-priority-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Task priority"
      >
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p} Priority
          </option>
        ))}
      </select>

      <button type="submit" className="hf-btn hf-btn-primary">
        <span className="hf-btn-icon">❤️</span> Add
      </button>
    </form>
  );
}
