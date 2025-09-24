import React from "react";
import { Link } from "react-router-dom";

export default function EraCard({ title, slug, summary }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "1rem",
      borderRadius: "8px",
      marginBottom: "1rem",
      background: "#f8f9fa"
    }}>
      <h3>{title}</h3>
      <p>{summary}</p>
      <Link to={`/${slug}`} style={{ color: "#0077cc" }}>Learn More</Link>
    </div>
  );
}
