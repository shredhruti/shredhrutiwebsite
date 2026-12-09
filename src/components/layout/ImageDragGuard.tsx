'use client';

import { useEffect } from 'react';

/**
 * Prevents native browser ghost-dragging on all <img> elements across browsers
 * (including Firefox, which ignores -webkit-user-drag: none) without affecting
 * link clicks, keyboard navigation, accessibility, or crawler access.
 */
export function ImageDragGuard() {
  useEffect(() => {
    function handleDragStart(event: DragEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.tagName === 'IMG' || target?.closest('img')) {
        event.preventDefault();
      }
    }

    document.addEventListener('dragstart', handleDragStart);
    return () => {
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  return null;
}
