import React, { useState } from "react";
import TodoList from "./components/TodoList";
import TodoModal from "./components/TodoModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo, updateTodo } from "./api/todos";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  // const [searchTerm, setSearchTerm] = useState("");
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setIsModalOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      setIsModalOpen(false);
    },
  });

  const handleSubmit = (todoData) => {
    if (editTodo) {
      updateMutation.mutate(todoData);
    } else {
      addMutation.mutate(todoData);
    }
    setEditTodo(null);
  };

  const handleEditTodo = (todo) => {
    setEditTodo(todo);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-gradient-to-r from-purple-100 to-blue-100">
    
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
        📋 Todo App
      </h1>

      {/* Search + Add Button */}
      {/* <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 mb-6"> */}
        {/* <input
          type="text"
          placeholder="Search by text..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/2"
        /> */}
        {/* <button
          onClick={() => {
            setEditTodo(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          Add Todo
        </button>
      </div> */}

      {/* Todo List */}
      <TodoList
        setEditTodo={handleEditTodo}
        openModal={() => setIsModalOpen(true)}
        // searchTerm={searchTerm}
      />

      {/* Modal */}
      <TodoModal
        isOpen={isModalOpen}
        closeModal={() => {
          setIsModalOpen(false);
          setEditTodo(null);
        }}
        onSubmit={handleSubmit}
        editTodo={editTodo}
      />
    </div>
  );
};

export default App;
