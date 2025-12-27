import { useRef, useState, useEffect } from "react"
import { GridCell } from "./GridCell"
import { useMousePosition } from "../hooks/useMousePosition"
import { useGridAnimation } from "../hooks/useGridAnimation"
import { calculateGridDimensions } from "../utils/gridCalculations"
import type { GridDimensions, EffectMode } from "../types/grid.types"
import { getResponsiveConfig } from "../utils/getResponsiveConfig"
import { debounce } from "../utils/common"

interface AnimatedGridProps {
  effectMode?: EffectMode
}

/**
 * Main animated grid component
 * Renders a full-screen grid with perspective distortion following mouse cursor
 */
export function AnimatedGrid({
  effectMode = "perspective",
}: AnimatedGridProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cellRefs = useRef<(HTMLDivElement | null)[]>([])
  const [gridData, setGridData] = useState<GridDimensions | null>(null)
  const [config, setConfig] = useState(() =>
    getResponsiveConfig(window.innerWidth, effectMode)
  )
  const mousePosition = useMousePosition()

  // Calculate grid dimensions on mount and window resize
  useEffect(() => {
    const updateGrid = () => {
      // Update config based on new window size
      const newConfig = getResponsiveConfig(window.innerWidth, effectMode)
      setConfig(newConfig)

      const dimensions = calculateGridDimensions(
        window.innerWidth,
        window.innerHeight,
        newConfig,
        effectMode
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
  }, [effectMode])

  // Apply animations
  useGridAnimation(
    cellRefs,
    mousePosition,
    gridData?.cells || [],
    config,
    effectMode
  )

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
          gridTemplateColumns: `repeat(${gridData?.columns || 0}, ${
            config.cellSize
          }px)`,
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
