import { Link } from "react-router-dom"
import { AnimatedGrid } from "../components/AnimatedGrid"

/**
 * Perspective Tilt Grid Page
 * Shows animated grid with 3D perspective tilt effects
 */
export function PerspectiveTiltGrid() {
  return (
    <>
      {/* Animated grid background - fixed position, z-0 */}
      <AnimatedGrid />

      {/* Overlay content - fixed position on top, z-10 */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <div className="h-full flex flex-col">
          {/* Header with back button */}
          <div className="p-6 pointer-events-auto">
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-lg shadow-md transition-all text-gray-800 font-medium"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Gallery
            </Link>
          </div>

          {/* Main content */}
          <div className="flex-1 flex items-center justify-center pointer-events-auto">
            <div className="text-center px-8">
              <h1 className="text-6xl font-bold text-gray-800 mb-4">
                Perspective Tilt Grid
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Move your mouse to interact with the grid. Watch as tiles
                respond with 3D perspective distortion, scaling, and opacity
                changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
