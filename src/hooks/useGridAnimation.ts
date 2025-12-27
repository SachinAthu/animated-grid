import { useEffect, useRef, RefObject } from "react"
import type {
  MousePosition,
  CellData,
  GridConfig,
  EffectMode,
} from "../types/grid.types"
import {
  calculateDistance,
  calculateTransform,
  calculateGlassBreakTransform,
} from "../utils/gridCalculations"

/**
 * Custom hook for animating grid cells using direct CSS transforms
 * More performant than GSAP quickTo and avoids warnings
 */
export function useGridAnimation(
  cellRefs: RefObject<(HTMLDivElement | null)[]>,
  mousePosition: MousePosition,
  cells: CellData[],
  config: GridConfig,
  effectMode: EffectMode = "perspective"
): void {
  const animationFrameId = useRef<number | null>(null)
  const lastMousePosition = useRef<MousePosition>(mousePosition)

  useEffect(() => {
    if (cells.length === 0 || cellRefs.current.length === 0) return

    // Ensure transform origin is set on all cells
    cellRefs.current.forEach((ref) => {
      if (ref) {
        ref.style.transformOrigin = "center center"
      }
    })

    // Update animations when mouse moves
    const updateAnimations = () => {
      cells.forEach((cell, index) => {
        const ref = cellRefs.current[index]
        if (!ref) return

        // Calculate distance from cursor to cell center
        const distance = calculateDistance(mousePosition, cell.center)

        // Calculate transform values based on effect mode
        const transform =
          effectMode === "glass-break"
            ? calculateGlassBreakTransform(distance, cell, config)
            : calculateTransform(distance, mousePosition, cell.center, config)

        // Apply transforms directly via CSS for better performance
        // Using scale and rotations only - simpler and no position shift
        ref.style.transform = `scale(${transform.scale}) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`
        ref.style.opacity = transform.opacity.toString()
      })

      lastMousePosition.current = mousePosition
    }

    // Only update if mouse position changed
    if (
      mousePosition.x !== lastMousePosition.current.x ||
      mousePosition.y !== lastMousePosition.current.y
    ) {
      // Cancel previous frame if exists
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }

      // Schedule update
      animationFrameId.current = requestAnimationFrame(updateAnimations)
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
        animationFrameId.current = null
      }
    }
  }, [mousePosition, cells, config, effectMode])
}
