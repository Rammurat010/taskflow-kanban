// src/components/KanbanBoard/KanbanBoard.jsx
import React from "react";
import { classNames } from "../../utils/classNames"; // Import from utility
import { KanbanColumn } from "./KanbanColumn";
import { TaskModal } from "./TaskModal";
import { useDragAndDrop } from "../../hooks/useDragAndDrop";
import { useKanbanBoard } from "../../hooks/useKanbanBoard";

export const KanbanBoard = ({
  columns: initialColumns = [],
  tasks: initialTasks = {},
  onTaskMove,
  onTaskCreate,
  onTaskUpdate,
  onTaskDelete,
  className = "",
}) => {
  const {
    columns,
    tasks,
    selectedTask,
    isModalOpen,
    handleTaskMove,
    handleTaskCreate,
    handleTaskUpdate,
    handleTaskDelete,
    openTaskModal,
    closeTaskModal,
  } = useKanbanBoard(initialColumns, initialTasks);

  const {
    isDragging,
    draggedId,
    dropTargetId,
    dragOverIndex,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  } = useDragAndDrop();

  const handleInternalTaskMove = (
    taskId,
    fromColumnId,
    toColumnId,
    newIndex
  ) => {
    handleTaskMove(taskId, fromColumnId, toColumnId, newIndex);
    if (onTaskMove) {
      onTaskMove(taskId, fromColumnId, toColumnId, newIndex);
    }
  };

  const handleInternalTaskCreate = (columnId, task) => {
    handleTaskCreate(columnId, task);
    if (onTaskCreate) {
      onTaskCreate(columnId, task);
    }
  };

  const handleInternalTaskUpdate = (taskId, updates) => {
    handleTaskUpdate(taskId, updates);
    if (onTaskUpdate) {
      onTaskUpdate(taskId, updates);
    }
  };

  const handleInternalTaskDelete = (taskId) => {
    handleTaskDelete(taskId);
    if (onTaskDelete) {
      onTaskDelete(taskId);
    }
  };

  const handleSaveTask = (taskData) => {
    if (selectedTask) {
      handleInternalTaskUpdate(selectedTask.id, taskData);
    } else {
      handleInternalTaskCreate(taskData.status, taskData);
    }
  };

  const handleDragStartInternal = (e, taskId) => {
    e.dataTransfer.setData("text/plain", taskId);
    handleDragStart(taskId);
  };

  const handleDragOverInternal = (e, columnId, index) => {
    e.preventDefault();
    handleDragOver(columnId, index);
  };

  const handleDropInternal = (e, columnId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (taskId) {
      const fromColumn = columns.find((col) => col.taskIds.includes(taskId));
      if (fromColumn) {
        const newIndex = tasks[taskId]
          ? columnId === fromColumn.id
            ? dragOverIndex !== null
              ? dragOverIndex
              : fromColumn.taskIds.indexOf(taskId)
            : columns.find((col) => col.id === columnId)?.taskIds.length || 0
          : 0;

        handleInternalTaskMove(taskId, fromColumn.id, columnId, newIndex);
      }
    }
    handleDragEnd();
  };

  return (
    <div className={classNames("w-full", className)}>
      {/* Board Container */}
      <div className="flex gap-6 p-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
        {columns.map((column) => {
          const columnTasks = column.taskIds
            .map((taskId) => tasks[taskId])
            .filter((task) => task);

          return (
            <div
              key={column.id}
              className="snap-start"
              onDragOver={(e) => handleDragOverInternal(e, column.id)}
              onDrop={(e) => handleDropInternal(e, column.id)}
            >
              <KanbanColumn
                column={column}
                tasks={columnTasks}
                isOverColumn={dropTargetId === column.id}
                onTaskMove={handleInternalTaskMove}
                onAddTask={() => openTaskModal(null, column.id)}
                onEditTask={openTaskModal}
                onDeleteTask={handleInternalTaskDelete}
              />
            </div>
          );
        })}
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={closeTaskModal}
        task={selectedTask}
        columns={columns}
        onSave={handleSaveTask}
        onDelete={handleInternalTaskDelete}
      />
    </div>
  );
};
