import type {
  MousePosition,
  CellPosition,
  GridConfig,
  TransformResult,
  GridDimensions,
  CellData,
} from '../types/grid.types';

/**
 * Calculate Euclidean distance between cursor and cell center
 */
export function calculateDistance(
  cursor: MousePosition,
  cellCenter: CellPosition
): number {
  const dx = cursor.x - cellCenter.x;
  const dy = cursor.y - cellCenter.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Calculate transform values for a cell based on distance from cursor
 */
export function calculateTransform(
  distance: number,
  cursor: MousePosition,
  cellCenter: CellPosition,
  config: GridConfig
): TransformResult {
  const {
    maxInfluenceRadius,
    maxScale,
    maxZTranslation,
    maxRotation,
    minOpacity,
  } = config;

  // Calculate influence (1 at cursor, 0 at maxInfluenceRadius)
  const influence = Math.max(0, 1 - distance / maxInfluenceRadius);

  // Apply exponential falloff for more dramatic effect near cursor
  const easeInfluence = Math.pow(influence, 1.5);

  // Scale: larger when closer to cursor
  const scale = 1 + easeInfluence * (maxScale - 1);

  // Z-translation: positive brings cell toward viewer
  const z = easeInfluence * maxZTranslation;

  // Opacity: fade cells far from cursor
  const opacity = minOpacity + influence * (1 - minOpacity);

  // Rotation: tilt toward cursor for 3D effect
  const dx = cursor.x - cellCenter.x;
  const dy = cursor.y - cellCenter.y;
  const angle = easeInfluence * maxRotation;

  // Normalize direction and apply rotation
  const normalizedDy = distance > 0 ? dy / distance : 0;
  const normalizedDx = distance > 0 ? dx / distance : 0;

  // Negative because Y-axis is inverted in screen coordinates
  const rotateX = -normalizedDy * angle;
  const rotateY = normalizedDx * angle;

  return { scale, opacity, z, rotateX, rotateY };
}

/**
 * Calculate grid dimensions and generate cell data
 */
export function calculateGridDimensions(
  viewportWidth: number,
  viewportHeight: number,
  config: GridConfig
): GridDimensions {
  const { cellSize, gap } = config;
  const cellWithGap = cellSize + gap;

  // Calculate how many cells fit
  const columns = Math.ceil(viewportWidth / cellWithGap) + 1;
  const rows = Math.ceil(viewportHeight / cellWithGap) + 1;

  // Calculate grid offset to center it
  const gridWidth = columns * cellWithGap - gap;
  const gridHeight = rows * cellWithGap - gap;
  const offsetX = Math.max(0, (viewportWidth - gridWidth) / 2);
  const offsetY = Math.max(0, (viewportHeight - gridHeight) / 2);

  // Generate cell data with center coordinates (absolute positions)
  const cells: CellData[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      // Absolute position in pixels
      const x = offsetX + col * cellWithGap + cellSize / 2;
      const y = offsetY + row * cellWithGap + cellSize / 2;

      cells.push({
        id: `cell-${row}-${col}`,
        row,
        column: col,
        center: { x, y },
      });
    }
  }

  return { rows, columns, cells };
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}
