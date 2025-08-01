import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/todos";

const TodoList = () => {
  const { data: todos, isLoading, isError } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading todos</p>;

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="p-3 bg-white border rounded shadow-sm text-gray-800"
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
