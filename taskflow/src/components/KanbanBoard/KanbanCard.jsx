// src/components/KanbanBoard/KanbanCard.jsx
import React from "react";
import { classNames } from "../../utils/classNames"; // Import from utility
import { Avatar } from "../primitives/Avatar";
import {
  formatDate,
  isOverdue,
  getPriorityBadgeColor,
  getPriorityColor,
} from "../../utils/task.utils";

export const KanbanCard = React.memo(
  ({ task, isDragging = false, onEdit, onDelete, dragHandleProps = {} }) => {
    const handleClick = () => {
      onEdit(task);
    };

    const handleKeyDown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onEdit(task);
      }
    };

    const priorityColor = getPriorityColor(task.priority);
    const priorityBadgeColor = getPriorityBadgeColor(task.priority);

    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={`${task.title}. Status: ${task.status}. Priority: ${task.priority}. Press space to edit.`}
        className={classNames(
          "bg-white border border-neutral-200 rounded-lg p-3 shadow-card cursor-pointer transition-all duration-200",
          "hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
          isDragging && "opacity-50 rotate-3 shadow-lg",
          priorityColor
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...dragHandleProps}
      >
        {/* Header with title and priority */}
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-medium text-sm text-neutral-900 line-clamp-2 flex-1 mr-2">
            {task.title}
          </h4>
          {task.priority && task.priority !== "medium" && (
            <span
              className={classNames(
                "text-xs px-2 py-0.5 rounded capitalize flex-shrink-0",
                priorityBadgeColor
              )}
            >
              {task.priority}
            </span>
          )}
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-neutral-600 mb-2 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {task.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
            {task.tags.length > 3 && (
              <span className="text-xs bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded">
                +{task.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer with assignee and due date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {task.assignee && <Avatar name={task.assignee} size="small" />}

            {task.dueDate && (
              <span
                className={classNames(
                  "text-xs px-2 py-0.5 rounded",
                  isOverdue(task.dueDate)
                    ? "bg-error-100 text-error-700"
                    : "bg-neutral-100 text-neutral-700"
                )}
              >
                Due: {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
);

KanbanCard.displayName = "KanbanCard";
