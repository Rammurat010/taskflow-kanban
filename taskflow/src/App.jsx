// src/app.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { KanbanBoard } from "./components/KanbanBoard/KanbanBoard";
import "./styles/globals.css";

// Sample data for the demo application
const demoColumns = [
  {
    id: "todo",
    title: "To Do",
    color: "#6b7280",
    taskIds: ["task-1", "task-2", "task-6"],
    maxTasks: 10,
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#3b82f6",
    taskIds: ["task-3", "task-7"],
    maxTasks: 5,
  },
  {
    id: "review",
    title: "Review",
    color: "#f59e0b",
    taskIds: ["task-8"],
    maxTasks: 3,
  },
  {
    id: "done",
    title: "Done",
    color: "#10b981",
    taskIds: ["task-4", "task-5"],
    maxTasks: 20,
  },
];

const demoTasks = {
  "task-1": {
    id: "task-1",
    title: "Implement drag and drop functionality",
    description:
      "Add smooth drag and drop functionality to kanban cards with visual feedback and proper state management",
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
      "Create intuitive modal for adding and editing task details with form validation and rich text support",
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
      "Configure TypeScript with strict mode, proper type definitions, and build optimization",
    status: "in-progress",
    priority: "urgent",
    assignee: "John Doe",
    tags: ["setup", "typescript", "configuration"],
    createdAt: new Date(2024, 0, 9),
  },
  "task-4": {
    id: "task-4",
    title: "Create project folder structure",
    description:
      "Setup organized folder structure following best practices and component architecture",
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
    description:
      "Install all required dependencies and configure build tools for optimal development experience",
    status: "done",
    priority: "low",
    assignee: "John Doe",
    tags: ["setup", "dependencies"],
    createdAt: new Date(2024, 0, 8),
  },
  "task-6": {
    id: "task-6",
    title: "Add responsive design for mobile",
    description:
      "Implement mobile-first responsive design with touch-friendly interactions",
    status: "todo",
    priority: "medium",
    assignee: "Mike Johnson",
    tags: ["responsive", "mobile", "design"],
    createdAt: new Date(2024, 0, 12),
    dueDate: new Date(2024, 0, 25),
  },
  "task-7": {
    id: "task-7",
    title: "Implement accessibility features",
    description:
      "Add keyboard navigation, screen reader support, and proper ARIA labels",
    status: "in-progress",
    priority: "high",
    assignee: "Sarah Wilson",
    tags: ["accessibility", "a11y", "keyboard"],
    createdAt: new Date(2024, 0, 12),
    dueDate: new Date(2024, 0, 19),
  },
  "task-8": {
    id: "task-8",
    title: "Write comprehensive documentation",
    description:
      "Create detailed documentation with usage examples and API reference",
    status: "review",
    priority: "medium",
    assignee: "Tom Brown",
    tags: ["documentation", "guide"],
    createdAt: new Date(2024, 0, 13),
    dueDate: new Date(2024, 0, 22),
  },
};

function App() {
  const handleTaskMove = (taskId, fromColumn, toColumn, newIndex) => {
    console.log("Task moved:", { taskId, fromColumn, toColumn, newIndex });
    // In a real app, you would make an API call here
  };

  const handleTaskCreate = (columnId, task) => {
    console.log("Task created:", { columnId, task });
    // In a real app, you would make an API call here
  };

  const handleTaskUpdate = (taskId, updates) => {
    console.log("Task updated:", { taskId, updates });
    // In a real app, you would make an API call here
  };

  const handleTaskDelete = (taskId) => {
    console.log("Task deleted:", taskId);
    // In a real app, you would make an API call here
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <h1 className="text-2xl font-bold text-neutral-900">
                Kanban Board
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
              <button className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600">
                  Total Tasks
                </p>
                <p className="text-2xl font-bold text-neutral-900">
                  {Object.keys(demoTasks).length}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-primary-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600">
                  In Progress
                </p>
                <p className="text-2xl font-bold text-neutral-900">
                  {demoColumns.find((col) => col.id === "in-progress")?.taskIds
                    .length || 0}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600">
                  Completed
                </p>
                <p className="text-2xl font-bold text-neutral-900">
                  {demoColumns.find((col) => col.id === "done")?.taskIds
                    .length || 0}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600">Overdue</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {
                    Object.values(demoTasks).filter(
                      (task) => task.dueDate && new Date() > task.dueDate
                    ).length
                  }
                </p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
          <div className="p-6 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900">
                  Project Tasks
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Drag and drop tasks between columns to update their status
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors focus-ring text-sm font-medium">
                  Add New Task
                </button>
                <button className="px-4 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors focus-ring text-sm font-medium">
                  Filter
                </button>
              </div>
            </div>
          </div>

          <KanbanBoard
            columns={demoColumns}
            tasks={demoTasks}
            onTaskMove={handleTaskMove}
            onTaskCreate={handleTaskCreate}
            onTaskUpdate={handleTaskUpdate}
            onTaskDelete={handleTaskDelete}
          />
        </div>

        {/* Demo Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-blue-900 mb-2">
                How to use this Kanban Board
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>
                  • <strong>Drag and drop</strong> tasks between columns to
                  change their status
                </li>
                <li>
                  • <strong>Click on any task</strong> to view and edit details
                </li>
                <li>
                  • <strong>Use the "Add Task" button</strong> at the bottom of
                  each column to create new tasks
                </li>
                <li>
                  • <strong>Priority colors</strong> are shown as left borders
                  on task cards
                </li>
                <li>
                  • <strong>WIP limits</strong> are displayed in column headers
                  (e.g., "3/5")
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-neutral-600">
              Built with React, Tailwind CSS, and Storybook
            </div>
            <div className="flex space-x-6 text-sm text-neutral-600">
              <a href="#" className="hover:text-primary-600 transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors">
                GitHub
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors">
                Storybook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default App;
