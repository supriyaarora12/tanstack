import React, { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo, updateTodo } from "../api/todos";

const TodoForm = ({ editTodo, setEditTodo }) => {
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState("");

  const queryClient = useQueryClient();

  useEffect(() => {
    if (editTodo) {
      setText(editTodo.text);
      setDescription(editTodo.description);
      setCategory(editTodo.category);
      setTags(editTodo.tags.join(", "));
      setImage(editTodo.image);
    }
  }, [editTodo]);

  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      resetForm();
    },
  });

  const resetForm = () => {
    setText("");
    setDescription("");
    setCategory("");
    setTags("");
    setImage("");
    setEditTodo(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const todoData = {
  id: Date.now().toString(), // generates unique id
  text,
  description,
  category,
  tags: tags.split(",").map((tag) => tag.trim()),
  image: image || "https://via.placeholder.com/150",
};


    if (editTodo) {
      updateMutation.mutate({ ...editTodo, ...todoData });
    } else {
      addMutation.mutate(todoData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      <input className="w-full border p-2 rounded" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter todo title" />
      <input className="w-full border p-2 rounded" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description" />
      <input className="w-full border p-2 rounded" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Enter category" />
      <input className="w-full border p-2 rounded" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Enter tags comma-separated" />
      <input className="w-full border p-2 rounded" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Enter image URL" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">{editTodo ? "Update" : "Add"}</button>
    </form>
  );
};

export default TodoForm;
