import React, { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo, updateTodo } from "../api/todos";

const TodoForm = ({ editTodo, setEditTodo }) => {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");

  const queryClient = useQueryClient();

  useEffect(() => {
    if (editTodo) {
      setText(editTodo.text);
      setCategory(editTodo.category || "");
      setTags(editTodo.tags?.join(", ") || "");
    }
  }, [editTodo]);

  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setText("");
      setCategory("");
      setTags("");
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setText("");
      setCategory("");
      setTags("");
      setEditTodo(null);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const todoData = {
      text,
      category,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    };

    if (editTodo) {
      updateMutation.mutate({ ...editTodo, ...todoData });
    } else {
      addMutation.mutate(todoData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a todo..."
        className="w-full border p-2 rounded"
      />
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter category..."
        className="w-full border p-2 rounded"
      />
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Enter tags (comma-separated)..."
        className="w-full border p-2 rounded"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        {editTodo ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
