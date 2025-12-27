import { Link } from "react-router-dom"

interface GridVariation {
  path: string
  title: string
  description: string
}

const gridVariations: GridVariation[] = [
  {
    path: "/perspective-tilt",
    title: "Perspective Tilt Grid",
    description:
      "Interactive grid with 3D perspective tilt and scale effects. Tiles respond to mouse movement with rotation and opacity changes.",
  },
  {
    path: "/glass-break",
    title: "Glass Break Grid",
    description:
      "Chaotic glass-breaking effect with random rotations per cell. Each tile tilts and distorts independently when near the cursor, creating a shattered glass appearance.",
  },
  // Add more grid variations here as you create them
  // {
  //   path: "/wave-grid",
  //   title: "Wave Grid",
  //   description: "Grid with wave-like motion following the cursor",
  // },
]

export function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 flex flex-col items-center">
      <div className="max-w-4xl space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Animated Grid Gallery
          </h1>
          <p className="text-xl text-gray-600">
            Explore different animated grid backgrounds with interactive mouse
            effects
          </p>
        </header>

        <div className="space-y-6">
          {gridVariations.map((variation) => (
            <Link
              key={variation.path}
              to={variation.path}
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-2 border-transparent hover:border-gray-300"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {variation.title}
              </h2>
              <p className="text-gray-600">{variation.description}</p>
              <div className="mt-4 text-blue-600 font-medium flex items-center">
                View Demo
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <footer className="text-center text-gray-500 text-sm">
          <p>Click on any grid to see it in action</p>
        </footer>
      </div>
    </div>
  )
}
