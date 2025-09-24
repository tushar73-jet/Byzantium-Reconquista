import React from "react";
import "./BackgroundVideo.css";

export default function BackgroundVideo() {
  return (
    <div className="video-background">
      <video
        src="/byzantium.mp4"
        autoPlay
        loop
        playsInline
        style={{
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
      <div className="video-overlay">
        <h1>Byzantine Reconquest</h1>
        <p>Faith, Power, and the Legacy of Rome</p>
        <p>Explore the great reconquests and restorations of the Byzantine Empire across centuries.</p>
      </div>
    </div>
  );
}