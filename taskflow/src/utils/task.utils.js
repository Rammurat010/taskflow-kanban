// src/utils/task.utils.js
import { format, isAfter, isToday, isTomorrow } from "date-fns";

export const isOverdue = (dueDate) => {
  return isAfter(new Date(), dueDate);
};

export const getInitials = (name) => {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const getPriorityColor = (priority) => {
  const colors = {
    low: "border-l-blue-500 bg-blue-50 text-blue-700",
    medium: "border-l-yellow-500 bg-yellow-50 text-yellow-700",
    high: "border-l-orange-500 bg-orange-50 text-orange-700",
    urgent: "border-l-red-500 bg-red-50 text-red-700",
  };
  return colors[priority] || colors.medium;
};

export const getPriorityBadgeColor = (priority) => {
  const colors = {
    low: "bg-blue-100 text-blue-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-orange-100 text-orange-700",
    urgent: "bg-red-100 text-red-700",
  };
  return colors[priority] || colors.medium;
};

export const formatDate = (date) => {
  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  return format(date, "MMM dd");
};

export const reorderTasks = (tasks, startIndex, endIndex) => {
  const result = Array.from(tasks);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

export const moveTaskBetweenColumns = (
  sourceColumn,
  destColumn,
  sourceIndex,
  destIndex
) => {
  const sourceClone = Array.from(sourceColumn);
  const destClone = Array.from(destColumn);
  const [removed] = sourceClone.splice(sourceIndex, 1);
  destClone.splice(destIndex, 0, removed);
  return {
    source: sourceClone,
    destination: destClone,
  };
};
