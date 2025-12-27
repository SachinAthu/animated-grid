import React from "react"
import type { CellData, GridConfig } from "../types/grid.types"

interface GridCellProps {
  cellData: CellData
  config: GridConfig
}

/**
 * Individual grid cell component
 * Memoized for performance - only re-renders when props change
 */
export const GridCell = React.memo(
  React.forwardRef<HTMLDivElement, GridCellProps>(
    ({ cellData: _cellData, config }, ref) => {
      const { cellSize, cellColor } = config

      return (
        <div
          ref={ref}
          style={{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            backgroundColor: cellColor,
            borderRadius: "2px",
            opacity: config.minOpacity,
            transformOrigin: "center center",
            backfaceVisibility: "hidden",
            transition: "transform 0.15s ease-out, opacity 0.15s ease-out",
          }}
        />
      )
    }
  )
)

GridCell.displayName = "GridCell"
