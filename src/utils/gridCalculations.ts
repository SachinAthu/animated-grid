import type {
  MousePosition,
  CellPosition,
  GridConfig,
  TransformResult,
  GridDimensions,
  CellData,
} from "../types/grid.types"

/**
 * Calculate Euclidean distance between cursor and cell center
 */
export function calculateDistance(
  cursor: MousePosition,
  cellCenter: CellPosition
): number {
  const dx = cursor.x - cellCenter.x
  const dy = cursor.y - cellCenter.y
  return Math.sqrt(dx * dx + dy * dy)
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
  const { maxInfluenceRadius, maxScale, maxRotation, minOpacity } = config

  // Calculate influence (1 at cursor, 0 at maxInfluenceRadius)
  const influence = Math.max(0, 1 - distance / maxInfluenceRadius)

  // Apply exponential falloff for more dramatic effect near cursor
  const easeInfluence = Math.pow(influence, 1.5)

  // Scale: larger when closer to cursor
  const scale = 1 + easeInfluence * (maxScale - 1)

  // Opacity: fade cells far from cursor
  const opacity = minOpacity + influence * (1 - minOpacity)

  // Rotation: tilt toward cursor for 3D effect
  const dx = cursor.x - cellCenter.x
  const dy = cursor.y - cellCenter.y
  const angle = easeInfluence * maxRotation

  // Normalize direction and apply rotation
  const normalizedDy = distance > 0 ? dy / distance : 0
  const normalizedDx = distance > 0 ? dx / distance : 0

  // Negative because Y-axis is inverted in screen coordinates
  const rotateX = -normalizedDy * angle
  const rotateY = normalizedDx * angle

  return { scale, opacity, rotateX, rotateY }
}

/**
 * Calculate grid dimensions and generate cell data
 * Uses CSS Grid approach - calculates exact columns that fit without cropping
 */
export function calculateGridDimensions(
  viewportWidth: number,
  viewportHeight: number,
  config: GridConfig
): GridDimensions {
  const { cellSize, gap } = config

  // Calculate how many COMPLETE cells fit in width (no cropping on right)
  const columns = Math.floor((viewportWidth + gap) / (cellSize + gap))

  // Calculate how many rows needed to fill height (bottom can be cropped)
  const rows = Math.ceil((viewportHeight + gap) / (cellSize + gap)) + 1

  // Generate cell data with center coordinates for animation calculations
  const cells: CellData[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      // Calculate center position based on CSS Grid layout
      // Each cell is at: col * (cellSize + gap) and row * (cellSize + gap)
      const x = col * (cellSize + gap) + cellSize / 2
      const y = row * (cellSize + gap) + cellSize / 2

      cells.push({
        id: `cell-${row}-${col}`,
        row,
        column: col,
        center: { x, y },
      })
    }
  }

  return { rows, columns, cells }
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}
