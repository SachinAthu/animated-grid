import { useState, useEffect, useRef } from 'react';
import type { MousePosition } from '../types/grid.types';

/**
 * Custom hook to track mouse position with RAF throttling for performance
 * Returns absolute coordinates (pixels from top-left)
 */
export function useMousePosition(): MousePosition {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: -10000, // Start off-screen
    y: -10000,
  });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Use requestAnimationFrame to throttle updates
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(() => {
          // Use absolute coordinates
          const x = event.clientX;
          const y = event.clientY;

          setMousePosition({ x, y });
          rafId.current = null;
        });
      }
    };

    // Use passive listener for better scroll performance
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return mousePosition;
}
