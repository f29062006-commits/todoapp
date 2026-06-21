import React, { useState } from "react";

const PRIORITY_CLASS = {
  High: "hf-priority-high",
  Medium: "hf-priority-medium",
  Low: "hf-priority-low",
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const saveEdit = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      onEdit(task.id, trimmed);
    } else {
      setEditText(task.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`hf-task-card ${task.completed ? "completed" : ""}`}>
      <button
        className={`hf-heart-toggle ${task.completed ? "filled" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as active" : "Mark as completed"}
        title={task.completed ? "Completed" : "Mark complete"}
      >
        {task.completed ? "❤️" : "🤍"}
      </button>

      <div className="hf-task-content">
        {isEditing ? (
          <input
            type="text"
            className="hf-edit-input"
            value={editText}
            autoFocus
            onChange={(e) => setEditText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span
            className="hf-task-text"
            onDoubleClick={() => setIsEditing(true)}
            title="Double-click to edit"
          >
            {task.text}
          </span>
        )}

        <span className={`hf-priority-badge ${PRIORITY_CLASS[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="hf-task-actions">
        <button
          className="hf-icon-btn hf-edit-btn"
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
          title="Edit"
        >
          ✏️
        </button>
        <button
          className="hf-icon-btn hf-delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
