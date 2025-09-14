import React from "react";
import { useTaskState } from "../context/TaskContext";
import Loader from "../components/Loader";
import { useUI } from "../context/UIContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import TaskCardDashboard from "../components/TaskCardDashboard";

export default function TaskDashboard() {
  const { tasks, loading, error } = useTaskState();

  if (loading) return <Loader />;
  if (error) return <p style={{ color: "red" }}>Failed to load tasks</p>;

  
  const summary = [
    { name: "Todo", value: tasks.filter((t) => t.status === "todo").length },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === "inprogress").length,
    },
    { name: "Done", value: tasks.filter((t) => t.status === "done").length },
  ];

  const COLORS = ["#ff9800", "#2196f3", "#4caf50"];

  // Show only last 5 tasks (sorted by createdAt if available)
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="tasks-dashboard" style={{ marginLeft: "30px" }}>
      {/*  Summary Chart */}
      <div className="dashboard-summary" style={{ marginBottom: "2rem" }}>
        <h2>Task Overview</h2>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={summary}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {summary.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/*  Recent Tasks (Card Style) */}
      <div>
        <h3>Recent Tasks</h3>
        <div className="task-list">
          {recentTasks.length > 0 ? (
            recentTasks.map((task) => (
              <TaskCardDashboard key={task.id} task={task} />
            ))
          ) : (
            <p>No recent tasks found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
