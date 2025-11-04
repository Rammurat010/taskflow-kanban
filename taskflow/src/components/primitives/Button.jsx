// src/components/primitives/Button.jsx
import React from "react";
import { classNames } from "../../utils/classNames"; // Import from utility

export const Button = React.forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "medium",
      className = "",
      disabled = false,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
      primary:
        "bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700",
      secondary:
        "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 active:bg-neutral-300",
      ghost: "text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200",
      danger: "bg-error-500 text-white hover:bg-error-600 active:bg-error-700",
    };

    const sizeClasses = {
      small: "px-3 py-1.5 text-sm",
      medium: "px-4 py-2 text-sm",
      large: "px-6 py-3 text-base",
    };

    const classes = classNames(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    return (
      <button ref={ref} className={classes} disabled={disabled} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
