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

const API_URL = "http://127.0.0.1:8000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useLocalStorage("heartflow_theme_dark", false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await fetch(API_URL + "/");
        if (!response.ok) throw new Error("Backend unavailable");
        const data = await response.json();
        const serverTasks = data.tasks || [];
        setTasks(serverTasks);
        setApiError("");
      } catch (error) {
        setApiError("Backend unavailable — using local data for now.");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, [setTasks]);

  const addTask = async (text, priority) => {
    const fallbackTask = {
      id: generateId(),
      text,
      priority,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [fallbackTask, ...prev]);

    try {
      const response = await fetch(API_URL + "/add/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          priority,
          completed: false,
          createdAt: fallbackTask.createdAt,
        }),
      });

      if (!response.ok) throw new Error("API failed");

      const newTask = await response.json();
      setTasks((prev) => [newTask, ...prev.filter((task) => task.id !== fallbackTask.id)]);
      setApiError("");
    } catch (error) {
      setApiError("Task saved locally because backend is unavailable.");
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const updatedTask = { ...task, completed: !task.completed };
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? updatedTask : t))
    );

    try {
      const response = await fetch(`${API_URL}/${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) throw new Error("API failed");
      setApiError("");
    } catch (error) {
      setApiError("Task status updated locally.");
    }
  };

  const deleteTask = async (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));

    try {
      const response = await fetch(`${API_URL}/${id}/delete/`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("API failed");
      setApiError("");
    } catch (error) {
      setApiError("Task removed locally.");
    }
  };

  const editTask = async (id, newText) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const updatedTask = { ...task, text: newText };
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? updatedTask : t))
    );

    try {
      const response = await fetch(`${API_URL}/${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) throw new Error("API failed");
      setApiError("");
    } catch (error) {
      setApiError("Task edited locally.");
    }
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
        {apiError && <p className="hf-empty-subtext">{apiError}</p>}
        {loading ? (
          <div className="hf-empty-state">
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskList
            tasks={visibleTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        )}
        <footer className="hf-footer">
          <p>Made with 💗 using React.js + Django</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
