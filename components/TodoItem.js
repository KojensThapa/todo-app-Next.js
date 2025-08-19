// components/TodoItem.js
"use client";

import { useState } from "react";

export default function TodoItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(item.text);

  const submitEdit = () => {
    const t = val.trim();
    if (t && t !== item.text) onEdit(item.id, t);
    setEditing(false);
  };

  return (
    <li className="item">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={item.done}
          onChange={() => onToggle(item.id)}
        />
      </label>

      {editing ? (
        <input
          className="textInput"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submitEdit();
            if (e.key === "Escape") {
              setVal(item.text);
              setEditing(false);
            }
          }}
          onBlur={submitEdit}
          autoFocus
        />
      ) : (
        <span
          className={`text ${item.done ? "done" : ""}`}
          onDoubleClick={() => setEditing(true)}
        >
          {item.text}
        </span>
      )}

      <button className="delete" onClick={() => onDelete(item.id)}>
        ✕
      </button>
    </li>
  );
}
