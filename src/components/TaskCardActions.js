import React from "react";
import { useTaskDispatch } from "../context/TaskContext";

function TaskCardActions({ task }) {
  const { updateTask, removeTask, openModal } = useTaskDispatch();

  const id = task.id;

  return (
    <div className="tm-task-actions">
      <button onClick={() => openModal(task)} className="tm-btn">
        Edit
      </button>

      <button onClick={() => removeTask(id)} className="tm-btn danger">
        Delete
      </button>

      {task.status !== "done" && (
        <button
          onClick={() => updateTask(id, { ...task, status: "done", completed: true })}
          className="tm-btn success"
        >
          Mark Done
        </button>
      )}
    </div>
  );
}

export default TaskCardActions;
