import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, deleteTodo } from "../api/todos";
import { FaTrash, FaEdit } from "react-icons/fa";

const TodoList = ({ setEditTodo }) => {
  const queryClient = useQueryClient();

  // Fetch todos from API
  const { data: todos, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  // Mutation to delete a todo
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <ul className="space-y-3">
      {todos?.map((todo) => (
        <li
          key={todo.id}
          className="bg-white p-3 border rounded shadow-sm space-y-1"
        >
          <div className="flex justify-between items-center">
            <span className="font-medium text-lg">{todo.text}</span>
            <div className="flex gap-3">
              <button
                onClick={() => setEditTodo(todo)}
                className="text-yellow-500 hover:text-yellow-600"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => deleteMutation.mutate(todo.id)}
                className="text-red-500 hover:text-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>

          {/* Show category */}
          {todo.category && (
            <p className="text-sm text-gray-600">
              <strong>Category:</strong> {todo.category}
            </p>
          )}

          {/* Show tags */}
          {todo.tags?.length > 0 && (
            <div className="text-sm text-gray-600">
              <strong>Tags:</strong>{" "}
              {todo.tags.map((tag, i) => (
                <span key={i} className="mr-2">#{tag}</span>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
