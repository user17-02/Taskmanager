import React, { useState, useEffect, useCallback } from "react";
import { useOutletContext } from "react-router-dom";
import { useTaskState, useTaskDispatch } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function SortableTask({ task, onEdit, onDelete, onMarkDone }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    marginBottom: "10px",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard
        task={task}
        onEdit={onEdit}
        onDelete={onDelete}
        onMarkDone={onMarkDone}
      />
    </div>
  );
}

export default function Tasks() {
  const { tasks } = useTaskState();
  const { search, filter } = useOutletContext();
  const { openModal, removeTask, updateTask } = useTaskDispatch();

  const [orderedTasks, setOrderedTasks] = useState(tasks);

  useEffect(() => {
    setOrderedTasks(tasks);
  }, [tasks]);

  const handleEdit = useCallback((task) => openModal(task), [openModal]);
  const handleDelete = useCallback((id) => removeTask(id), [removeTask]);
  const handleMarkDone = useCallback(
    (id, updatedTask) => updateTask(id, updatedTask),
    [updateTask]
  );

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      setOrderedTasks((prev) => {
        const oldIndex = prev.findIndex((t) => t.id === active.id);
        const newIndex = prev.findIndex((t) => t.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  }, []);

  //  Apply filters + search
  let filteredTasks = [...orderedTasks];
  if (filter !== "all") {
    filteredTasks = filteredTasks.filter((t) => t.status === filter);
  }
  if (search) {
    filteredTasks = filteredTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  return (
    <div className="tasks-page">
      <div className="tasks-header" style={{ display: "flex", justifyContent: "space-between", margin: "0 20px" }}>
        <h2>My Tasks</h2>
        <button onClick={() => openModal()} className="tm-newtask-btn">
          + New Task
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={filteredTasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            <div className="tm-task-grid">
              {filteredTasks.map((task) => (
                <SortableTask
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onMarkDone={handleMarkDone}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <TaskModal />
    </div>
  );
}
