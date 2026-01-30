import React, { useState } from "react";

function ImageGallery() {
  const images = [
    "https://picsum.photos/id/1015/300/200",
    "https://picsum.photos/id/1016/300/200",
    "https://picsum.photos/id/1018/300/200"
  ];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div style={{ padding: "20px" }}>
      <h2>35. Image Gallery</h2>
      <img src={images[index]} alt="Gallery" style={{ width: "300px", borderRadius: "8px" }} />
      <div style={{ marginTop: "10px" }}>
        <button onClick={prev}>Previous</button>
        <button onClick={next} style={{ marginLeft: "10px" }}>Next</button>
      </div>
    </div>
  );
}

export default ImageGallery;
