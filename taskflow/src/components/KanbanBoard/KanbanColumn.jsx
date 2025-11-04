// src/components/KanbanBoard/KanbanColumn.jsx
import React from "react";
import { classNames } from "../../utils/classNames"; // Import from utility
import { Button } from "../primitives/Button";
import { KanbanCard } from "./KanbanCard";
import { getColumnColor, isColumnOverLimit } from "../../utils/column.utils";

export const KanbanColumn = React.memo(
  ({
    column,
    tasks = [],
    isOverColumn = false,
    onTaskMove,
    onAddTask,
    onEditTask,
    onDeleteTask,
    dragHandleProps = {},
  }) => {
    const columnColor = getColumnColor(column.color);
    const isOverLimit = isColumnOverLimit(column, tasks);

    const handleDragOver = (e) => {
      e.preventDefault();
    };

    const handleDrop = (e) => {
      e.preventDefault();
      const taskId = e.dataTransfer.getData("text/plain");
      if (taskId && onTaskMove) {
        onTaskMove(taskId, column.id, tasks.length);
      }
    };

    return (
      <div
        role="region"
        aria-label={`${column.title} column. ${tasks.length} tasks.`}
        className={classNames(
          "flex flex-col w-80 bg-neutral-50 rounded-xl border-2 border-dashed transition-colors",
          columnColor,
          isOverColumn ? "border-primary-300 bg-primary-50" : ""
        )}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {/* Column Header */}
        <div
          className="flex items-center justify-between p-4 border-b border-neutral-200 sticky top-0 bg-inherit rounded-t-xl z-10"
          {...dragHandleProps}
        >
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-neutral-900">{column.title}</h3>
            <span className="bg-neutral-200 text-neutral-700 text-xs px-2 py-0.5 rounded-full">
              {tasks.length}
              {column.maxTasks && ` / ${column.maxTasks}`}
            </span>
          </div>

          {isOverLimit && (
            <span
              className="text-error-500 text-sm"
              title="Work in progress limit reached"
            >
              ⚠️
            </span>
          )}
        </div>

        {/* Tasks List */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[70vh]">
          {tasks.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">
              <p className="text-sm">No tasks</p>
              <p className="text-xs mt-1">
                Drag tasks here or click below to add
              </p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <KanbanCard
                key={task.id}
                task={task}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>

        {/* Add Task Button */}
        <div className="p-4 border-t border-neutral-200">
          <Button
            variant="ghost"
            size="small"
            className="w-full justify-center"
            onClick={() => onAddTask(column.id)}
            disabled={isOverLimit}
          >
            + Add Task
          </Button>
        </div>
      </div>
    );
  }
);

KanbanColumn.displayName = "KanbanColumn";
