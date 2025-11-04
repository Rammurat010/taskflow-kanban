// src/components/primitives/Avatar.jsx
import React from "react";
import { clsx } from "clsx";
import { getInitials } from "../../utils/task.utils";

export const Avatar = ({ name, src, size = "medium", className = "" }) => {
  const sizeClasses = {
    small: "w-6 h-6 text-xs",
    medium: "w-8 h-8 text-sm",
    large: "w-10 h-10 text-base",
  };

  const classes = clsx(
    "rounded-full bg-primary-500 text-white flex items-center justify-center font-medium",
    sizeClasses[size],
    className
  );

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx(
          "rounded-full object-cover",
          sizeClasses[size],
          className
        )}
      />
    );
  }

  return <div className={classes}>{getInitials(name)}</div>;
};
