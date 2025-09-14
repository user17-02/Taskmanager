import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks"; 

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---------- CRUD ----------

// Get all tasks
export const fetchTasks = async () => {
  const res = await api.get("/");
  return res.data;
};

// Get single task
export const fetchTask = async (id) => {
  const res = await api.get(`/${id}`);
  return res.data;
};

// Create new task
export const createTask = async (newTask) => {
  const res = await api.post("/", newTask);
  return res.data;
};

// Update 
export const updateTask = async (id, updatedTask) => {
  const res = await api.patch(`/${id}`, updatedTask);
  return res.data;
};

// Delete
export const deleteTask = async (id) => {
  return await api.delete(`/${id}`); 
};
