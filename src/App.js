import React, { useState, useEffect, createContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ProtectedRoute from "./Pages/Protectedroute";
import TaskDashboard from "./Pages/Taskdashboard";
import TaskDetails from "./Pages/TaskDetails";
import Tasks from "./Pages/Tasks";
import Profile from "./Pages/Profile";
import { TaskProvider } from "./context/TaskContext";
import Layout from "./components/Layout";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import DebugTest from "./api/Debug/DebugTest.js";

import "./App.css";

export const AuthContext = createContext();

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        const decoded = jwtDecode(token);
        const now = Date.now() / 1000;

        if (decoded.exp && decoded.exp > now) {
          setUser(JSON.parse(storedUser));
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          localStorage.removeItem("userId");
          toast.error("Session expired. Please log in again.");
        }
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("userId");
      }
    }
  }, []);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <AuthContext.Provider value={{ user, setUser }}>
        <TaskProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login setUser={setUser} />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route path="/tasks" element={<TaskDashboard />} />
                <Route path="/tasks/:id" element={<TaskDetails />} />
                <Route path="/my-tasks" element={<Tasks />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/debug" element={<DebugTest />} />
              </Route>

       
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Router>
        </TaskProvider>
      </AuthContext.Provider>
    </>
  );
}

export default App;
