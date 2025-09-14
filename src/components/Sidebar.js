import React from "react";
import { NavLink } from "react-router-dom";
import { FiPlus, FiGrid, FiUser, FiList } from "react-icons/fi";
import { useTaskDispatch } from "../context/TaskContext";

export default function Sidebar() {
  const { openModal } = useTaskDispatch();

  return (
    <aside className="tm-sidebar" aria-label="Sidebar">
      {/* Brand Section */}
      <div className="brand">
        <div className="tm-brand-badge">TM</div>
        <div className="tm-brand-text">
          <div className="title-row">
            <h2>Task Manager</h2>
          </div>
          <p className="muted">Organize work — simple &amp; fast</p>
        </div>
      </div>

      {/* Add Task button */}
      <button
        className="tm-newtask-btn"
        onClick={() => openModal(null)} // 
      >
        <FiPlus /> <span>New Task</span>
      </button>

      {/* Navigation */}
      <nav className="tm-nav" aria-label="Main navigation">
        <NavLink
          to="/tasks"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <FiGrid /> <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/my-tasks"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <FiList /> <span>Tasks</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <FiUser /> <span>Profile</span>
        </NavLink>
      </nav>
    </aside>
  );
}
