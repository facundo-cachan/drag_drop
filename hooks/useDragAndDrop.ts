'use client';

import { useState, useCallback } from "react";
import { DragDropUtils } from "@/utils/dragDrop";

import { getInitials } from "@/utils/string";

import type { DragEvent } from "react";

/**
 * Custom hook for Drag and Drop functionality.
 * This hook wraps the base drag and drop utilities and provides state for tracking drag/over status.
 */
export const useDragAndDrop = () => {
  const [containerId, setContainerId] = useState('');
  const [isOver, setIsOver] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const onDragStart = useCallback((ev: DragEvent<HTMLElement>) => {
    setIsDragging(true);
    DragDropUtils.dragStartHandler(ev);
  }, []);

  const onDragOver = useCallback((ev: DragEvent<HTMLElement>) => {
    setContainerId(ev.currentTarget.id);
    setIsOver(true);
    DragDropUtils.dragOverHandler(ev);
  }, []);

  const onDragLeave = useCallback((ev: DragEvent<HTMLElement>) => {
    console.log('onDragLeave', ev);

    setIsOver(false);
    DragDropUtils.dragLeaveHandler(ev);
  }, []);

  const onDrop = useCallback((ev: DragEvent<HTMLElement>) => {
    setIsOver(false);
    DragDropUtils.dropHandler(ev);
  }, []);

  const onDragEnd = useCallback((ev: DragEvent<HTMLElement>) => {
    const element = ev.currentTarget;

    if ((element.parentNode as HTMLElement)?.id === containerId) {
      element.textContent = element.textContent?.length >= 3 ? getInitials(element.textContent || "") : element.textContent;
      element.classList.remove("w-auto", "p-2");
      element.classList.add("avatar");
    }

    setIsDragging(false);
    DragDropUtils.dragEndHandler(ev);
  }, [containerId]);

  return {
    isDragging,
    isOver,
    handlers: {
      onDragStart,
      onDragOver,
      onDragLeave,
      onDrop,
      onDragEnd,
    },
  };
};
