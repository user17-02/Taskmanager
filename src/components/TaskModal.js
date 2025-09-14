import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTaskState, useTaskDispatch } from "../context/TaskContext";
import toast from "react-hot-toast";
import "./TaskModal.css";

export default function TaskModal() {
  const { modalOpen, editingTask } = useTaskState();
  const { addTask, updateTask, closeModal } = useTaskDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (editingTask) {
      reset({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    } else {
      reset({ title: "", description: "", status: "todo" });
    }
  }, [editingTask, reset]);

  // Handle form submit
  const onSubmit = async (data) => {
    try {
      if (editingTask) {
        //  Update task
        await updateTask(editingTask.id, { ...editingTask, ...data });
        toast.success("Task updated successfully!");
      } else {
        // Add new task
        await addTask(data);
        toast.success("Task added successfully!");
      }
      closeModal();
    } catch (err) {
      console.error(" Task save failed:", err);
      toast.error("Something went wrong!");
    }
  };

  if (!modalOpen) return null;

  return (
    <div className="tm-modal-overlay">
      <div className="tm-modal">
        <h2>{editingTask ? "Edit Task" : "Add Task"}</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Title */}
          <div className="form-group">
            <label>Title</label>
            <input
              {...register("title", { required: "Title is required" })}
              placeholder="Enter task title"
            />
            {errors.title && (
              <span className="error">{errors.title.message}</span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description</label>
            <textarea
              {...register("description")}
              placeholder="Enter task description"
            />
          </div>

          {/* Status */}
          <div className="form-group">
            <label>Status</label>
            <select {...register("status")}>
              <option value="todo">Todo</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="submit" className="tm-btn success">
              {editingTask ? "Update" : "Add"}
            </button>
            <button type="button" className="tm-btn" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
