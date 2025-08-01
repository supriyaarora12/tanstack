
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, deleteTodo } from "../api/todos";
import { FaTrash, FaEdit } from "react-icons/fa";

const TodoList = ({ setEditTodo }) => {
  const queryClient = useQueryClient();

  const { data: todos, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-white p-2 border rounded shadow-sm"
        >
          <span>{todo.text}</span>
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
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
