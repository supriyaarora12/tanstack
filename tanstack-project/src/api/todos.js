import axios from "axios";

const API_URL = "http://localhost:3000/todos";
export const getTodos = async (pageParam = 1) => {
  const res = await axios.get(`${API_URL}?_page=${pageParam}&_limit=5&_sort=id&_order=asc`);
   return {
    data: res.data, 
    nextPage: res.data.length === 5 ? pageParam + 1 : undefined
  };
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
