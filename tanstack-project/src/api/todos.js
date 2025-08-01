
import axios from "axios";

const API_URL = "http://localhost:3000/todos";

export const getTodos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addTodo = async (newTodo) => {
  const res = await axios.post(API_URL, newTodo);
  return res.data;
};

export const updateTodo = async (updatedTodo) => {
  const res = await axios.put(`${API_URL}/${updatedTodo.id}`, updatedTodo);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
