// app/page.js
"use client";

import { useEffect, useState } from "react";
import TodoItem from "../components/TodoItem";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function HomePage() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done

  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("todo-items");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("todo-items", JSON.stringify(items));
    }
  }, [items]);

  const addItem = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems([{ id: uid(), text: t, done: false }, ...items]);
    setText("");
  };

  const toggleItem = (id) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));

  const deleteItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  const editItem = (id, newText) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, text: newText } : it)));

  const clearCompleted = () => setItems((prev) => prev.filter((it) => !it.done));

  const visible =
    filter === "all"
      ? items
      : filter === "active"
      ? items.filter((it) => !it.done)
      : items.filter((it) => it.done);

  const remaining = items.filter((it) => !it.done).length;

  return (
    <div className="card">
      <h1 className="title">Next.js To-Do</h1>

      <form className="add" onSubmit={addItem}>
        <input
          className="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
        />
        <button className="btn" type="submit">
          Add
        </button>
      </form>

      <div className="controls">
        <span className="muted">{remaining} left</span>
        <div className="filters">
          <button
            className={`pill ${filter === "all" ? "active" : ""}`}
            type="button"
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`pill ${filter === "active" ? "active" : ""}`}
            type="button"
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={`pill ${filter === "done" ? "active" : ""}`}
            type="button"
            onClick={() => setFilter("done")}
          >
            Done
          </button>
        </div>
        <button className="link" type="button" onClick={clearCompleted}>
          Clear completed
        </button>
      </div>

      <ul className="list" role="list">
        {visible.length === 0 ? (
          <li className="empty muted">No items here yet.</li>
        ) : (
          visible.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onToggle={toggleItem}
              onDelete={deleteItem}
              onEdit={editItem}
            />
          ))
        )}
      </ul>
    </div>
  );
}
