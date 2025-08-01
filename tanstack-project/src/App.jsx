import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <div className="max-w-xl mx-auto mt-10 p-4 bg-gray-100 rounded shadow-md">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-600">Todo App</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
};

export default App;
