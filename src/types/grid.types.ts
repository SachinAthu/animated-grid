export interface MousePosition {
  x: number
  y: number
}

export interface CellPosition {
  x: number
  y: number
}

export interface CellData {
  id: string
  row: number
  column: number
  center: CellPosition
}

export interface GridConfig {
  cellSize: number
  gap: number
  backgroundColor: string
  cellColor: string
  maxInfluenceRadius: number
  maxScale: number
  maxRotation: number
  minOpacity: number
  animationDuration: number
}

export interface TransformResult {
  scale: number
  opacity: number
  rotateX: number
  rotateY: number
}

export interface GridDimensions {
  rows: number
  columns: number
  cells: CellData[]
}
