import { useRef, useState, useEffect } from "react"
import { GridCell } from "./GridCell"
import { useMousePosition } from "../hooks/useMousePosition"
import { useGridAnimation } from "../hooks/useGridAnimation"
import { calculateGridDimensions, debounce } from "../utils/gridCalculations"
import type { GridDimensions, GridConfig } from "../types/grid.types"

// Get responsive configuration based on screen size
function getResponsiveConfig(width: number): GridConfig {
  // Mobile
  if (width < 768) {
    return {
      cellSize: 40,
      gap: 4,
      backgroundColor: "#f8f9fa",
      cellColor: "#2d3748",
      maxInfluenceRadius: 200,
      maxScale: 1.4,
      maxZTranslation: 80,
      maxRotation: 8,
      minOpacity: 0.3,
      animationDuration: 0.3,
      animationEase: "power2.out",
    }
  }

  // Tablet
  if (width < 1024) {
    return {
      cellSize: 50,
      gap: 5,
      backgroundColor: "#f8f9fa",
      cellColor: "#2d3748",
      maxInfluenceRadius: 250,
      maxScale: 1.5,
      maxZTranslation: 100,
      maxRotation: 10,
      minOpacity: 0.28,
      animationDuration: 0.3,
      animationEase: "power2.out",
    }
  }

  // Desktop (default)
  return {
    cellSize: 60,
    gap: 6,
    backgroundColor: "#f8f9fa",
    cellColor: "#2d3748",
    maxInfluenceRadius: 200,
    maxScale: 1.1,
    maxZTranslation: 60,
    maxRotation: 4,
    minOpacity: 0.2,
    animationDuration: 0.2,
    animationEase: "power2.out",
  }
}

/**
 * Main animated grid component
 * Renders a full-screen grid with perspective distortion following mouse cursor
 */
export function AnimatedGrid() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cellRefs = useRef<(HTMLDivElement | null)[]>([])
  const [gridData, setGridData] = useState<GridDimensions | null>(null)
  const [config, setConfig] = useState(() =>
    getResponsiveConfig(window.innerWidth)
  )
  const mousePosition = useMousePosition()

  // Calculate grid dimensions on mount and window resize
  useEffect(() => {
    const updateGrid = () => {
      // Update config based on new window size
      const newConfig = getResponsiveConfig(window.innerWidth)
      setConfig(newConfig)

      const dimensions = calculateGridDimensions(
        window.innerWidth,
        window.innerHeight,
        newConfig
      )
      setGridData(dimensions)
      cellRefs.current = new Array(dimensions.cells.length).fill(null)
    }

    // Initial calculation
    updateGrid()

    // Update on resize with debouncing
    const debouncedUpdate = debounce(updateGrid, 250)
    window.addEventListener("resize", debouncedUpdate)

    return () => {
      window.removeEventListener("resize", debouncedUpdate)
    }
  }, [])

  // Apply animations
  useGridAnimation(cellRefs, mousePosition, gridData?.cells || [], config)

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ backgroundColor: config.backgroundColor }}
    >
      <div
        ref={containerRef}
        className="w-full h-full relative"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
      >
        {gridData?.cells.map((cell, index) => (
          <GridCell
            key={cell.id}
            ref={(el) => {
              cellRefs.current[index] = el
            }}
            cellData={cell}
            config={config}
          />
        ))}
      </div>
    </div>
  )
}
