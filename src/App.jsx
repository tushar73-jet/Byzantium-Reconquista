import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // <-- Uncomment this line
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Justinian from "./pages/Justinian";
import Heraclius from "./pages/RomanCrusade";
import DarkAges from "./pages/DarkAges";
import Macedonian from "./pages/Macedonian";
import Komnenoi from "./pages/Komnenos";
import Nicaean from "./pages/Laskaris";
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/justinian" element={<Justinian />} />
        <Route path="/heraclius" element={<Heraclius />} />
        <Route path="/dark-ages" element={<DarkAges />} />
        <Route path="/macedonian" element={<Macedonian />} />
        <Route path="/komnenoi" element={<Komnenoi />} />
        <Route path="/nicaean" element={<Nicaean />} />
      </Routes>
    </Router>
  );
}
