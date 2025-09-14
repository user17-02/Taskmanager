import React from "react";
import { Link } from "react-router-dom";
import { useTaskDispatch } from "../context/TaskContext";

function TaskCard({ task, dragHandleProps = {} }) {
  const { updateTask, removeTask, openModal } = useTaskDispatch();
  const id = task.id;

  return (
    <div className="tm-task-card">
      <div
        className="tm-task-head"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button {...dragHandleProps} className="tm-drag-handle" type="button">☰</button>
          <h4
            className="tm-task-title"
            style={{ textDecoration: task.status === "done" ? "line-through" : "none" }}
          >
            <Link to={`/tasks/${id}`}>{task.title}</Link>
          </h4>
        </div>
        <span className={`tm-badge ${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p className="tm-task-desc">{task.description}</p>}

      <div className="tm-task-meta">
        <small>
          {task.createdAt ? new Date(task.createdAt).toLocaleString() : "No date"}
        </small>
      </div>

      <div className="tm-task-actions">
        <button onClick={() => openModal(task)} className="tm-btn">Edit</button>

        <button
          onClick={() => {
            console.log("🗑 delete clicked id:", id);
            removeTask(id);
          }}
          className="tm-btn danger"
        >
          Delete
        </button>

        {task.status !== "done" && (
          <button
            onClick={() => {
              console.log(" markdone clicked id:", id);
              updateTask(id, { status: "done" }); 
            }}
            className="tm-btn success"
          >
            Mark Done
          </button>
        )}
      </div>
    </div>
  );
}

export default React.memo(TaskCard);
