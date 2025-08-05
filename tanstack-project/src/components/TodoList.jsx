import React, { useState } from "react";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { getTodos, deleteTodo } from "../api/todos";
import { FaTrash, FaEdit } from "react-icons/fa";

const TodoList = ({ setEditTodo, openModal }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const queryClient = useQueryClient();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
  queryKey: ["todos"],
  queryFn: ({ pageParam = 1 }) => getTodos(pageParam),
  getNextPageParam: (lastPage, allPages) =>
   lastPage.data.length === 5 ? allPages.length + 1 : undefined,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  const allTodos = data?.pages?.flatMap((page) => page.data) || [];

  const filteredTodos = allTodos.filter((todo) =>
    todo?.text?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error fetching todos!</p>;

  return (
    <>
      {/* Top header: Title + Search & Add */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4 mb-6 gap-3">
        <h1 className="text-2xl font-bold text-blue-600 w-full sm:w-auto text-center sm:text-left">
          📋 
        </h1>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by text..."
            value={searchTerm}
            onChange={(e) => {
  console.log("Search input:", e.target.value); // 👈 Debug line
  setSearchTerm(e.target.value);
}}
            className="border p-2 rounded w-full sm:w-64"
          />
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add Todo
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className="bg-white shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-transform duration-300 rounded-lg group overflow-hidden"
          >
            {/* Image with overlay edit/delete icons */}
            <div className="relative">
              {todo.image && (
                <img
                  src={todo.image}
                  alt={todo.text || "Todo image"}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => {
                    setEditTodo(todo);
                    openModal();
                  }}
                  className="bg-yellow-100 hover:bg-yellow-200 p-2 rounded"
                >
                  <FaEdit className="text-yellow-600" />
                </button>
                <button
                  onClick={() => deleteMutation.mutate(todo.id)}
                  className="bg-red-100 hover:bg-red-200 p-2 rounded"
                >
                  <FaTrash className="text-red-600" />
                </button>
              </div>
            </div>

            {/* Text Info */}
            <div className="p-4">
              <h2 className="font-bold text-xl mb-1">{todo.text}</h2>
              <p className="text-gray-600 text-sm mb-2">{todo.description}</p>

              {todo.category && (
                <p className="text-sm mb-2">
                  <strong className="text-gray-700">Category:</strong>{" "}
                  <span className="text-blue-600">{todo.category}</span>
                </p>
              )}

              {Array.isArray(todo.tags) && todo.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3 text-sm">
                  {todo.tags.map((tag, index) => (
                    <span
                      key={`${todo.id}-${index}`}
                      className="bg-gray-200 px-2 py-1 rounded text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {hasNextPage && (
        <div className="text-right mt-6 px-4">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="bg-green-500 hover:bg-green-600 transition text-white px-6 py-2 rounded"
          >
            {isFetchingNextPage ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </>
  );
};

export default TodoList;
