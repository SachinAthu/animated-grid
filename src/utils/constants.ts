import type { GridConfig } from '../types/grid.types';

// Get responsive configuration based on screen size
function getResponsiveConfig(): GridConfig {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1920;

  // Mobile
  if (width < 768) {
    return {
      cellSize: 40,
      gap: 4,
      backgroundColor: '#f8f9fa',
      cellColor: '#2d3748',
      maxInfluenceRadius: 200,
      maxScale: 1.4,
      maxZTranslation: 80,
      maxRotation: 8,
      minOpacity: 0.3,
      animationDuration: 0.3,
      animationEase: 'power2.out',
    };
  }

  // Tablet
  if (width < 1024) {
    return {
      cellSize: 50,
      gap: 5,
      backgroundColor: '#f8f9fa',
      cellColor: '#2d3748',
      maxInfluenceRadius: 250,
      maxScale: 1.5,
      maxZTranslation: 100,
      maxRotation: 10,
      minOpacity: 0.28,
      animationDuration: 0.3,
      animationEase: 'power2.out',
    };
  }

  // Desktop (default)
  return {
    cellSize: 60,
    gap: 6,
    backgroundColor: '#f8f9fa',
    cellColor: '#2d3748',
    maxInfluenceRadius: 300,
    maxScale: 1.6,
    maxZTranslation: 120,
    maxRotation: 12,
    minOpacity: 0.25,
    animationDuration: 0.3,
    animationEase: 'power2.out',
  };
}

export const GRID_CONFIG = getResponsiveConfig();
