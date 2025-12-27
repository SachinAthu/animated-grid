import { BrowserRouter, Routes, Route } from "react-router-dom"
import { HomePage } from "./pages/HomePage"
import { PerspectiveTiltGrid } from "./pages/PerspectiveTiltGrid"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/perspective-tilt" element={<PerspectiveTiltGrid />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
