// src/utils/column.utils.js
export const getColumnColor = (color) => {
  const colors = {
    "#6b7280": "bg-neutral-200 border-neutral-300",
    "#3b82f6": "bg-blue-200 border-blue-300",
    "#f59e0b": "bg-yellow-200 border-yellow-300",
    "#10b981": "bg-green-200 border-green-300",
    "#8b5cf6": "bg-purple-200 border-purple-300",
    "#ef4444": "bg-red-200 border-red-300",
  };
  return colors[color] || colors["#6b7280"];
};

export const isColumnOverLimit = (column, tasks) => {
  if (!column.maxTasks) return false;
  return tasks.length >= column.maxTasks;
};
