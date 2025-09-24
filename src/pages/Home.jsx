import React from "react";
import EraCard from "../components/EraCard";
import BackgroundVideo from "../components/BackgroundVideo";

export default function Home() {

return (
    <main style={{ padding: "1rem", position: "relative" }}>
      <BackgroundVideo />
      <div style={{ position: "relative", zIndex: 2 }}>
      </div>
    </main>
  );
}

