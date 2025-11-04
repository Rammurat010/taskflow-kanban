// src/components/KanbanBoard/KanbanBoard.stories.jsx
import React from "react";
import { KanbanBoard } from "./KanbanBoard";

// Sample data
const sampleColumns = [
  {
    id: "todo",
    title: "To Do",
    color: "#6b7280",
    taskIds: ["task-1", "task-2"],
    maxTasks: 10,
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#3b82f6",
    taskIds: ["task-3"],
    maxTasks: 5,
  },
  { id: "review", title: "Review", color: "#f59e0b", taskIds: [], maxTasks: 3 },
  {
    id: "done",
    title: "Done",
    color: "#10b981",
    taskIds: ["task-4", "task-5"],
  },
];

const sampleTasks = {
  "task-1": {
    id: "task-1",
    title: "Implement drag and drop functionality",
    description:
      "Add smooth drag and drop functionality to kanban cards with visual feedback",
    status: "todo",
    priority: "high",
    assignee: "John Doe",
    tags: ["frontend", "feature", "interaction"],
    createdAt: new Date(2024, 0, 10),
    dueDate: new Date(2024, 0, 20),
  },
  "task-2": {
    id: "task-2",
    title: "Design task creation modal",
    description:
      "Create intuitive modal for adding and editing task details with form validation",
    status: "todo",
    priority: "medium",
    assignee: "Jane Smith",
    tags: ["design", "ui", "modal"],
    createdAt: new Date(2024, 0, 11),
    dueDate: new Date(2024, 0, 18),
  },
  "task-3": {
    id: "task-3",
    title: "Setup TypeScript configuration",
    description:
      "Configure TypeScript with strict mode and proper type definitions",
    status: "in-progress",
    priority: "urgent",
    assignee: "John Doe",
    tags: ["setup", "typescript", "configuration"],
    createdAt: new Date(2024, 0, 9),
  },
  "task-4": {
    id: "task-4",
    title: "Create project folder structure",
    description: "Setup organized folder structure following best practices",
    status: "done",
    priority: "low",
    assignee: "Jane Smith",
    tags: ["setup", "structure"],
    createdAt: new Date(2024, 0, 8),
    dueDate: new Date(2024, 0, 9),
  },
  "task-5": {
    id: "task-5",
    title: "Install and configure dependencies",
    description: "Install all required dependencies and configure build tools",
    status: "done",
    priority: "low",
    assignee: "John Doe",
    tags: ["setup", "dependencies"],
    createdAt: new Date(2024, 0, 8),
  },
};

// Generate large dataset for performance testing
const generateLargeDataset = () => {
  const largeColumns = [
    {
      id: "backlog",
      title: "Backlog",
      color: "#6b7280",
      taskIds: [],
      maxTasks: 50,
    },
    { id: "todo", title: "To Do", color: "#3b82f6", taskIds: [], maxTasks: 20 },
    {
      id: "in-progress",
      title: "In Progress",
      color: "#f59e0b",
      taskIds: [],
      maxTasks: 8,
    },
    {
      id: "review",
      title: "Review",
      color: "#8b5cf6",
      taskIds: [],
      maxTasks: 5,
    },
    { id: "done", title: "Done", color: "#10b981", taskIds: [], maxTasks: 100 },
  ];

  const largeTasks = {};
  const priorities = ["low", "medium", "high", "urgent"];
  const assignees = [
    "John Doe",
    "Jane Smith",
    "Mike Johnson",
    "Sarah Wilson",
    "Tom Brown",
  ];
  const tags = [
    "frontend",
    "backend",
    "design",
    "bug",
    "feature",
    "documentation",
    "testing",
  ];

  let taskId = 1;
  largeColumns.forEach((column) => {
    const taskCount =
      column.id === "backlog" ? 25 : column.id === "done" ? 15 : 8;

    for (let i = 0; i < taskCount; i++) {
      const id = `large-task-${taskId}`;
      largeColumns.find((col) => col.id === column.id).taskIds.push(id);

      largeTasks[id] = {
        id,
        title: `Task ${taskId}: ${
          ["Implement", "Fix", "Design", "Test", "Document"][taskId % 5]
        } ${["component", "bug", "feature", "layout", "api"][taskId % 5]}`,
        description: `This is a detailed description for task ${taskId} that explains what needs to be done and why it's important for the project.`,
        status: column.id,
        priority: priorities[taskId % 4],
        assignee: assignees[taskId % 5],
        tags: [tags[taskId % 7], tags[(taskId + 2) % 7]],
        createdAt: new Date(2024, 0, (taskId % 30) + 1),
        dueDate: new Date(2024, 1, (taskId % 28) + 1),
      };
      taskId++;
    }
  });

  return { largeColumns, largeTasks };
};

const { largeColumns, largeTasks } = generateLargeDataset();

export default {
  title: "Components/KanbanBoard",
  component: KanbanBoard,
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  args: {
    columns: sampleColumns,
    tasks: sampleTasks,
  },
};

export const EmptyState = {
  args: {
    columns: sampleColumns.map((col) => ({ ...col, taskIds: [] })),
    tasks: {},
  },
};

export const WithManyTasks = {
  args: {
    columns: largeColumns,
    tasks: largeTasks,
  },
};

export const DifferentPriorities = {
  args: {
    columns: sampleColumns,
    tasks: {
      ...sampleTasks,
      "task-6": {
        id: "task-6",
        title: "Low priority maintenance task",
        status: "todo",
        priority: "low",
        assignee: "Mike Johnson",
        tags: ["maintenance"],
        createdAt: new Date(2024, 0, 12),
      },
      "task-7": {
        id: "task-7",
        title: "Critical security fix required",
        status: "in-progress",
        priority: "urgent",
        assignee: "Sarah Wilson",
        tags: ["security", "bug"],
        createdAt: new Date(2024, 0, 12),
        dueDate: new Date(2024, 0, 13),
      },
    },
  },
};

export const InteractiveDemo = {
  args: {
    columns: sampleColumns,
    tasks: sampleTasks,
  },
  parameters: {
    controls: { hideNoControlsWarning: true },
  },
};

export const MobileView = {
  args: {
    columns: sampleColumns,
    tasks: sampleTasks,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
