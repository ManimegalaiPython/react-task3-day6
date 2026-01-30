import React, { useState } from "react";
import img1 from "../../assets/image4.png";
import img2 from "../../assets/image3.png";
import img3 from "../../assets/image5.png";

const Task40_ImageGallery = () => {
  const images = [img1, img2, img3];
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>Task 40: Simple Image Gallery</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`img-${i}`}
            width="120"
            style={{
              border: selected === i ? "3px solid green" : "1px solid #ccc",
              cursor: "pointer",
            }}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>

      {selected !== null && <p>Selected Image: {selected + 1}</p>}
    </div>
  );
};

export default Task40_ImageGallery;
