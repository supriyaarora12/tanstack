import React from "react";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { getTodos, deleteTodo } from "../api/todos";
import { FaTrash, FaEdit } from "react-icons/fa";

const TodoList = ({ setEditTodo }) => {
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
    queryFn: ({ pageParam = 1 }) => getTodos({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.nextPage; // from getTodos return
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  // Flatten the pages into a single list
  const allTodos = data?.pages.flatMap((page) => page.data) || [];

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error fetching todos!</p>;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {allTodos.map((todo) => (
          <div key={todo.id} className="bg-white shadow-md p-4 rounded relative">
            {todo.image && (
              <img
                src={todo.image}
                alt={todo.text}
                className="h-32 w-full object-cover rounded mb-2"
              />
            )}
            <h2 className="font-bold text-lg">{todo.text}</h2>
            <p className="text-sm text-gray-600">{todo.description}</p>

            {todo.category && (
              <p className="text-sm mt-1">
                Category: <span className="text-blue-600">{todo.category}</span>
              </p>
            )}

            {todo.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1 text-sm">
                {todo.tags.map((tag) => (
                  <span key={tag} className="bg-gray-200 px-2 py-1 rounded text-xs">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={() => setEditTodo(todo)} className="text-yellow-500">
                <FaEdit />
              </button>
              <button onClick={() => deleteMutation.mutate(todo.id)} className="text-red-500">
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {hasNextPage && (
        <div className="text-center mt-4">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            {isFetchingNextPage ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </>
  );
};

export default TodoList;
