import React, { createContext, useContext, useReducer, useEffect } from "react";
import {
  fetchTasks,
  createTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from "../api/tasksApi";

const TaskStateContext = createContext();
const TaskDispatchContext = createContext();

function taskReducer(state, action) {
  switch (action.type) {
    case "SET_TASKS":
      return { ...state, tasks: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };
    case "OPEN_MODAL":
      return { ...state, modalOpen: true, editingTask: action.payload };
    case "CLOSE_MODAL":
      return { ...state, modalOpen: false, editingTask: null };
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: [],
    modalOpen: false,
    editingTask: null,
  });

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchTasks();
        dispatch({ type: "SET_TASKS", payload: data });
      } catch (err) {
        console.error(" fetchTasks failed:", err);
      }
    })();
  }, []);

  async function addTask(task) {
    try {
      const res = await createTask({ ...task, createdAt: new Date().toISOString() });
      dispatch({ type: "ADD_TASK", payload: res });
    } catch (err) {
      console.error(" addTask failed:", err);
    }
  }

  async function updateTask(id, updatedTask) {
    try {
      const res = await apiUpdateTask(id, updatedTask);
      dispatch({ type: "UPDATE_TASK", payload: res });
    } catch (err) {
      console.error(" updateTask failed:", err?.response?.data || err.message || err);
    }
  }

  async function removeTask(id) {
    try {
      await apiDeleteTask(id);
      dispatch({ type: "DELETE_TASK", payload: id });
    } catch (err) {
      console.error(" removeTask failed:", err?.response?.data || err.message || err);
    }
  }

  function openModal(task = null) {
    dispatch({ type: "OPEN_MODAL", payload: task });
  }

  function closeModal() {
    dispatch({ type: "CLOSE_MODAL" });
  }

  return (
    <TaskStateContext.Provider value={state}>
      <TaskDispatchContext.Provider
        value={{ addTask, updateTask, removeTask, openModal, closeModal }}
      >
        {children}
      </TaskDispatchContext.Provider>
    </TaskStateContext.Provider>
  );
}

export function useTaskState() {
  return useContext(TaskStateContext);
}
export function useTaskDispatch() {
  return useContext(TaskDispatchContext);
}
