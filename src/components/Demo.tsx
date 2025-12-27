import { AnimatedGrid } from './AnimatedGrid';

/**
 * Demo component showing AnimatedGrid as a background
 * with overlay content demonstrating website usage
 */
export function Demo() {
  return (
    <div className="relative w-full h-full">
      {/* Animated grid background */}
      <AnimatedGrid />

      {/* Overlay content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center px-8">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            Animated Grid Background
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl">
            Move your mouse to interact with the grid. Watch as tiles respond
            with perspective distortion and opacity changes.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium">
              Get Started
            </button>
            <button className="px-8 py-3 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition-colors font-medium border-2 border-gray-800">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
