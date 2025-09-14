import React from "react";
import { useTaskState, useTaskDispatch } from "../../context/TaskContext";


export default function DebugTest() {
  const state = useTaskState();
  const dispatch = useTaskDispatch();

  console.log(" DebugTest mounted. state:", state);
  console.log(
    "🧪 DebugTest dispatch object keys:",
    dispatch && Object.keys(dispatch)
  );

  const firstTask = (state.tasks && state.tasks[0]) || null;

  return (
    <div style={{ padding: 20 }}>
      <h1>DEBUG: Task Context</h1>
      <pre>{JSON.stringify(state, null, 2)}</pre>

      <button onClick={() => dispatch?.openModal && dispatch.openModal()}>
        Open Modal (new)
      </button>
      <button
        onClick={() =>
          firstTask &&
          dispatch?.openModal &&
          dispatch.openModal(firstTask)
        }
      >
        Open Modal (edit first task)
      </button>
      <button
        onClick={() =>
          firstTask &&
          dispatch?.updateTask &&
          dispatch.updateTask(firstTask.id, {
            title: firstTask.title + " (debug)",
          })
        }
      >
        Update First Task
      </button>
      <button
        onClick={() =>
          firstTask &&
          dispatch?.removeTask &&
          dispatch.removeTask(firstTask.id)
        }
      >
        Delete First Task
      </button>
    </div>
  );
}
