// src/hooks/useDragAndDrop.js
import { useState, useCallback } from "react";

export const useDragAndDrop = () => {
  const [dragState, setDragState] = useState({
    isDragging: false,
    draggedId: null,
    dropTargetId: null,
    dragOverIndex: null,
  });

  const handleDragStart = useCallback((id) => {
    setDragState((prev) => ({
      ...prev,
      isDragging: true,
      draggedId: id,
    }));
  }, []);

  const handleDragOver = useCallback((targetId, index) => {
    setDragState((prev) => ({
      ...prev,
      dropTargetId: targetId,
      dragOverIndex: index,
    }));
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragState({
      isDragging: false,
      draggedId: null,
      dropTargetId: null,
      dragOverIndex: null,
    });
  }, []);

  return {
    ...dragState,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
};
