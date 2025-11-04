// src/hooks/useKanbanBoard.js
import { useState, useCallback } from "react";
import { reorderTasks, moveTaskBetweenColumns } from "../utils/task.utils";

export const useKanbanBoard = (initialColumns = [], initialTasks = {}) => {
  const [columns, setColumns] = useState(initialColumns);
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTaskMove = useCallback(
    (taskId, fromColumnId, toColumnId, newIndex) => {
      setColumns((prevColumns) => {
        const fromColumn = prevColumns.find((col) => col.id === fromColumnId);
        const toColumn = prevColumns.find((col) => col.id === toColumnId);

        if (!fromColumn || !toColumn) return prevColumns;

        const currentIndex = fromColumn.taskIds.indexOf(taskId);

        if (fromColumnId === toColumnId) {
          // Reorder within same column
          const newTaskIds = reorderTasks(
            fromColumn.taskIds,
            currentIndex,
            newIndex
          );
          return prevColumns.map((col) =>
            col.id === fromColumnId ? { ...col, taskIds: newTaskIds } : col
          );
        } else {
          // Move between columns
          const { source, destination } = moveTaskBetweenColumns(
            fromColumn.taskIds,
            toColumn.taskIds,
            currentIndex,
            newIndex
          );

          return prevColumns.map((col) => {
            if (col.id === fromColumnId) return { ...col, taskIds: source };
            if (col.id === toColumnId) return { ...col, taskIds: destination };
            return col;
          });
        }
      });

      // Update task status
      if (fromColumnId !== toColumnId) {
        setTasks((prevTasks) => ({
          ...prevTasks,
          [taskId]: {
            ...prevTasks[taskId],
            status: toColumnId,
          },
        }));
      }
    },
    []
  );

  const handleTaskCreate = useCallback((columnId, task) => {
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date(),
    };

    setTasks((prev) => ({ ...prev, [newTask.id]: newTask }));

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? { ...col, taskIds: [...col.taskIds, newTask.id] }
          : col
      )
    );
  }, []);

  const handleTaskUpdate = useCallback((taskId, updates) => {
    setTasks((prev) => ({
      ...prev,
      [taskId]: { ...prev[taskId], ...updates },
    }));
  }, []);

  const handleTaskDelete = useCallback((taskId) => {
    setTasks((prev) => {
      const newTasks = { ...prev };
      delete newTasks[taskId];
      return newTasks;
    });

    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        taskIds: col.taskIds.filter((id) => id !== taskId),
      }))
    );

    setIsModalOpen(false);
    setSelectedTask(null);
  }, []);

  const openTaskModal = useCallback((task = null) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  }, []);

  const closeTaskModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTask(null);
  }, []);

  return {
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
  };
};
