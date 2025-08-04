// src/App.jsx
import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [editTodo, setEditTodo] = useState(null);
  const [searchText, setSearchText] = useState(""); // 🔍 Search state

  return (
    <div className="max-w-xl mx-auto p-4 mt-10">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">Todo App</h1>

      {/* 🔍 Search input */}
      <input
        type="text"
        placeholder="Search task..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full mb-4 p-2 border border-gray-300 rounded"
      />

      <TodoForm editTodo={editTodo} setEditTodo={setEditTodo} />
      <TodoList setEditTodo={setEditTodo} searchText={searchText} />
    </div>
  );
}

export default App;
