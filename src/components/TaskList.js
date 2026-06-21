import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="hf-empty-state">
        <span className="hf-empty-icon">💔</span>
        <p>No tasks found</p>
        <span className="hf-empty-subtext">
          Add a new task or adjust your search & filters
        </span>
      </div>
    );
  }

  return (
    <ul className="hf-task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
