import React, { useState, useMemo, useEffect } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import TaskInput from "./components/TaskInput";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import useLocalStorage from "./hooks/useLocalStorage";
import { generateId } from "./utils/generateId";
import "./styles/App.css";

function App() {
  const [tasks, setTasks] = useLocalStorage("heartflow_tasks", []);
  const [darkMode, setDarkMode] = useLocalStorage("heartflow_theme_dark", false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const addTask = (text, priority) => {
    const newTask = {
      id: generateId(),
      text,
      priority,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    return { total, completed, pending: total - completed };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    let result = tasks;

    if (filter === "Active") result = result.filter((t) => !t.completed);
    if (filter === "Completed") result = result.filter((t) => t.completed);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((t) => t.text.toLowerCase().includes(q));
    }

    return result;
  }, [tasks, filter, search]);

  return (
    <div className="hf-wrapper">
      <div className="hf-floating-hearts" aria-hidden="true">
        <span>❤️</span>
        <span>💗</span>
        <span>💕</span>
        <span>💖</span>
        <span>❤️</span>
      </div>

      <div className="hf-container hf-glass">
        <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
        <Stats {...stats} />
        <TaskInput onAddTask={addTask} />
        <div className="hf-controls-row">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
        </div>
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
        <footer className="hf-footer">
          <p>Made with 💗 using React.js</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
