// src/components/KanbanBoard/TaskModal.jsx
import React, { useState, useEffect } from "react";
import { classNames } from "../../utils/classNames"; // Import from utility
import { Modal } from "../primitives/Modal";
import { Button } from "../primitives/Button";
import { Avatar } from "../primitives/Avatar";

export const TaskModal = ({
  isOpen,
  onClose,
  task,
  columns = [],
  onSave,
  onDelete,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "",
    priority: "medium",
    assignee: "",
    tags: [],
    dueDate: "",
  });
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || columns[0]?.id || "",
        priority: task.priority || "medium",
        assignee: task.assignee || "",
        tags: task.tags || [],
        dueDate: task.dueDate
          ? new Date(task.dueDate).toISOString().split("T")[0]
          : "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: columns[0]?.id || "",
        priority: "medium",
        assignee: "",
        tags: [],
        dueDate: "",
      });
    }
  }, [task, columns]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const taskData = {
      ...formData,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      tags: formData.tags.filter((tag) => tag.trim() !== ""),
    };

    onSave(taskData);
    onClose();
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? "Edit Task" : "Create New Task"}
      size="large"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ... rest of TaskModal JSX ... */}
      </form>
    </Modal>
  );
};
