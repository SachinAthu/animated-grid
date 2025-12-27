import React from 'react';
import type { CellData, GridConfig } from '../types/grid.types';

interface GridCellProps {
  cellData: CellData;
  config: GridConfig;
}

/**
 * Individual grid cell component
 * Memoized for performance - only re-renders when props change
 */
export const GridCell = React.memo(
  React.forwardRef<HTMLDivElement, GridCellProps>(
    ({ cellData, config }, ref) => {
      const { cellSize, cellColor } = config;

      // Calculate top-left corner from center position
      const left = cellData.center.x - cellSize / 2;
      const top = cellData.center.y - cellSize / 2;

      return (
        <div
          ref={ref}
          style={{
            position: 'absolute',
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            backgroundColor: cellColor,
            left: `${left}px`,
            top: `${top}px`,
            borderRadius: '2px',
            opacity: config.minOpacity,
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center',
            backfaceVisibility: 'hidden',
            transition: 'transform 0.15s ease-out, opacity 0.15s ease-out',
          }}
        />
      );
    }
  )
);

GridCell.displayName = 'GridCell';
