import { BrowserRouter, Routes, Route } from "react-router-dom"
import { HomePage } from "./pages/HomePage"
import { PerspectiveTiltGrid } from "./pages/PerspectiveTiltGrid"
import { GlassBreakGrid } from "./pages/GlassBreakGrid"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/perspective-tilt" element={<PerspectiveTiltGrid />} />
        <Route path="/glass-break" element={<GlassBreakGrid />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
