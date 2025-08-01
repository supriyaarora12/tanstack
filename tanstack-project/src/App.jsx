// src/App.jsx
import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [editTodo, setEditTodo] = useState(null);

  return (
    <div className="max-w-xl mx-auto p-4 mt-10">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
        Todo App
      </h1>
      <TodoForm editTodo={editTodo} setEditTodo={setEditTodo} />
      <TodoList setEditTodo={setEditTodo} />
    </div>
  );
}

export default App;
