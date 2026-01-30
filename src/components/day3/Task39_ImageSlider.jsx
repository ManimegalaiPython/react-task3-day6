import React, { useState } from "react";

function Task39_ImageSlider() {
  // Task 39: Image Slider
  const images = [
    "/image4.png",
    "/image5.png",
    "/image6.png"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex(
      (currentIndex - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    setCurrentIndex(
      (currentIndex + 1) % images.length
    );
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Task 39: Image Slider</h2>

      <img
        src={images[currentIndex]}
        alt="slider"
        width="200"
        height="200"
        style={{ borderRadius: "8px", marginBottom: "10px" }}
      />

      <div>
        <button onClick={prevImage}>Previous</button>
        <button onClick={nextImage} style={{ marginLeft: "10px" }}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Task39_ImageSlider;
