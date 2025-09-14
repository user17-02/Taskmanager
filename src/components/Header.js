import React, { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../App";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Header.css";

export default function Header({ search, setSearch, filter, setFilter }) {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

   
    setUser(null);


    toast.success("Logged out successfully!");

    navigate("/login");
  };

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="tm-header">
      <div className="tm-header-left">
        <h2>Task Manager</h2>
      </div>

      {/* Search + Filter */}
      <div className="task-filters">
        <input
          type="text"
          className="task-search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="task-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Profile Dropdown */}
      <div className="tm-header-right" ref={dropdownRef}>
        <div className="profile-dropdown">
          <button
            className="profile-btn"
            onClick={() => setOpen((prev) => !prev)}
          >
            {user?.username?.charAt(0).toUpperCase()}
          </button>
          {open && (
            <div className="dropdown-content">
              <button onClick={() => navigate("/profile")}>Settings</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
