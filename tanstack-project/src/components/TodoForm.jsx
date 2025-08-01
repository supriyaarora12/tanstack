

import React, { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo, updateTodo } from "../api/todos";

const TodoForm = ({ editTodo, setEditTodo }) => {
  const [text, setText] = useState("");

  const queryClient = useQueryClient();

  
  useEffect(() => {
    if (editTodo) {
      setText(editTodo.text);
    }
  }, [editTodo]);

  // Add new todo
  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setText("");
    },
  });

  // Update existing todo
  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setText("");
      setEditTodo(null);
    },
  });

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (editTodo) {
      updateMutation.mutate({ ...editTodo, text });
    } else {
      addMutation.mutate({ text });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a todo..."
        className="flex-1 border border-gray-300 p-2 rounded"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        {editTodo ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
