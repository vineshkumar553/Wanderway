import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Explore from "./pages/Explore"
import PlanTrip from "./pages/PlanTrip"
import About from "./pages/About"
import Contact from "./pages/Contact"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/plan-trip" element={<PlanTrip />} />
        <Route path="/About" element={<About />} />
        <Route path="Contact" element={<Contact/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App