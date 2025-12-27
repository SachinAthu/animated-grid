import { useRef, useState, useEffect } from "react"
import { GridCell } from "./GridCell"
import { useMousePosition } from "../hooks/useMousePosition"
import { useGridAnimation } from "../hooks/useGridAnimation"
import { calculateGridDimensions, debounce } from "../utils/gridCalculations"
import type { GridDimensions, GridConfig } from "../types/grid.types"

// Get responsive configuration based on screen size
function getResponsiveConfig(width: number): GridConfig {
  // Mobile - larger cells, fewer total cells for performance
  if (width < 768) {
    return {
      cellSize: 60,
      gap: 8,
      backgroundColor: "#f8f9fa",
      cellColor: "#2d3748",
      maxInfluenceRadius: 200,
      maxScale: 1.3,
      maxRotation: 8,
      minOpacity: 0.3,
      animationDuration: 0.3,
    }
  }

  // Tablet - medium cells
  if (width < 1024) {
    return {
      cellSize: 70,
      gap: 8,
      backgroundColor: "#f8f9fa",
      cellColor: "#2d3748",
      maxInfluenceRadius: 250,
      maxScale: 1.4,
      maxRotation: 10,
      minOpacity: 0.28,
      animationDuration: 0.3,
    }
  }

  // Desktop - smaller cells, more coverage
  return {
    cellSize: 60,
    gap: 8,
    backgroundColor: "#f8f9fa",
    cellColor: "#2d3748",
    maxInfluenceRadius: 250,
    maxScale: 1.3,
    maxRotation: 20,
    minOpacity: 0.28,
    animationDuration: 0.3,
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
      style={{
        backgroundColor: config.backgroundColor,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        ref={containerRef}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridData?.columns || 0}, ${config.cellSize}px)`,
          gap: `${config.gap}px`,
          height: "100%",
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
