import { useEffect, useRef, RefObject } from "react"
import type { MousePosition, CellData, GridConfig } from "../types/grid.types"
import { calculateDistance } from "../utils/gridCalculations"

/**
 * Custom hook for glass-breaking animation effect
 * Cells rotate randomly and distort based on proximity to cursor
 */
export function useGlassBreakAnimation(
  cellRefs: RefObject<(HTMLDivElement | null)[]>,
  mousePosition: MousePosition,
  cells: CellData[],
  config: GridConfig
): void {
  const animationFrameId = useRef<number | null>(null)
  const lastMousePosition = useRef<MousePosition>(mousePosition)

  // Store random rotation values for each cell (generated once)
  const cellRotations = useRef<
    Map<string, { x: number; y: number; z: number }>
  >(new Map())

  useEffect(() => {
    if (cells.length === 0 || cellRefs.current.length === 0) return

    // Generate random rotation values for each cell if not already generated
    cells.forEach((cell) => {
      if (!cellRotations.current.has(cell.id)) {
        cellRotations.current.set(cell.id, {
          x: Math.random() * 360 - 180, // Random rotation between -180 and 180
          y: Math.random() * 360 - 180,
          z: Math.random() * 360 - 180,
        })
      }
    })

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

        // Calculate influence based on distance (1 at cursor, 0 at max radius)
        const influence =
          distance < config.maxInfluenceRadius
            ? 1 - distance / config.maxInfluenceRadius
            : 0

        // Apply exponential easing for more dramatic effect near cursor
        const easedInfluence = Math.pow(influence, 1.2)

        // Calculate scale - maximum at cursor, decreases with distance
        const scale = 1 + easedInfluence * (config.maxScale - 1)

        // Calculate opacity - maximum at cursor, decreases with distance
        const opacity =
          config.minOpacity + easedInfluence * (1 - config.minOpacity)

        // Get the random rotation values for this cell
        const randomRotation = cellRotations.current.get(cell.id)!

        // Apply rotation based on influence - more rotation when closer to cursor
        // This creates the "glass breaking" effect with random tilting
        const rotateX = randomRotation.x * easedInfluence
        const rotateY = randomRotation.y * easedInfluence
        const rotateZ = randomRotation.z * easedInfluence * 0.5 // Less Z rotation for better effect

        // Apply transforms directly via CSS
        ref.style.transform = `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
        ref.style.opacity = opacity.toString()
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
  }, [mousePosition, cells, config])
}
