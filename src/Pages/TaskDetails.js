import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/tasks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Task not found");
        return res.json();
      })
      .then((data) => setTask(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!task) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p>Status: {task.status || (task.completed ? "Done" : "Todo")}</p>
    </div>
  );
}
