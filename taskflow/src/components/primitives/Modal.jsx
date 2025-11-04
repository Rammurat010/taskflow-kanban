// src/components/primitives/Modal.jsx
import React from "react";
import { createPortal } from "react-dom";
import { classNames } from "../../utils/classNames"; // Import from utility
import { Button } from "./Button";

export const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  size = "medium",
  className = "",
}) => {
  const sizeClasses = {
    small: "max-w-md",
    medium: "max-w-lg",
    large: "max-w-2xl",
    xlarge: "max-w-4xl",
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={classNames(
          "bg-white rounded-xl shadow-modal w-full animate-slide-up",
          sizeClasses[size],
          className
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2
            className="text-lg font-semibold text-neutral-900"
            id="modal-title"
          >
            {title}
          </h2>
          <Button
            variant="ghost"
            size="small"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </Button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body
  );
};
