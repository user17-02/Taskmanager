import React from "react";
import "./TaskCardDashboard.css";

function TaskCardDashboard({ task }) {
  return (
    <article className="tm-task-card-dashboard" aria-label={task.title}>
      <div className="tm-task-head">
        <h4 className="tm-task-title">{task.title}</h4>
        <span className={`tm-badge ${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p className="tm-task-desc">{task.description}</p>}

      <div className="tm-task-meta">
        <small>
          {task.createdAt ? new Date(task.createdAt).toLocaleString() : ""}
        </small>
      </div>
    </article>
  );
}

export default React.memo(TaskCardDashboard);
