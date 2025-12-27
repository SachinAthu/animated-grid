import type { EffectMode, GridConfig } from "../types/grid.types"

function getPerspectiveConfig(width: number): GridConfig {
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
    maxScale: 1.2,
    maxRotation: 20,
    minOpacity: 0.28,
    animationDuration: 0.3,
  }
}

function getGlassBreakConfig(width: number): GridConfig {
  // Mobile - larger cells, fewer total cells for performance
  if (width < 768) {
    return {
      cellSize: 60,
      gap: 8,
      backgroundColor: "#f8f9fa",
      cellColor: "#2d3748",
      maxInfluenceRadius: 200,
      maxScale: 1.2,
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
      maxScale: 1.2,
      maxRotation: 25,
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
    maxScale: 1.1,
    maxRotation: 45,
    minOpacity: 0.28,
    animationDuration: 0.3,
  }
}

// Get responsive configuration based on screen size
export function getResponsiveConfig(
  width: number,
  effectMode: EffectMode
): GridConfig {
  if (effectMode === "perspective") {
    return getPerspectiveConfig(width)
  } else if (effectMode === "glass-break") {
    return getGlassBreakConfig(width)
  }

  throw new Error(`Unknown effect mode: ${effectMode}`)
}
