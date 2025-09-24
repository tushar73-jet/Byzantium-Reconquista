import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#2b2d42", color: "white" }}>
      <h2 style={{ display: "inline", marginRight: "2rem" }}>Byzantine Reconquest</h2>
      <Link to="/" style={{ marginRight: "1rem", color: "white" }}>Home</Link>
      <Link to="/justinian" style={{ marginRight: "1rem", color: "white" }}>Justinian</Link>
      <Link to="/heraclius" style={{ marginRight: "1rem", color: "white" }}>Roman Crusade</Link>
      <Link to="/dark-ages" style={{ marginRight: "1rem", color: "white" }}>Dark Ages</Link>
      <Link to="/macedonian" style={{ marginRight: "1rem", color: "white" }}>Macedonian</Link>
      <Link to="/komnenoi" style={{ marginRight: "1rem", color: "white" }}>Komnenos</Link>
      <Link to="/nicaean" style={{ marginRight: "1rem", color: "white" }}>Laskaris</Link>
    </nav>
  );
}
