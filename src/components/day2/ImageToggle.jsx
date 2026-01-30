import { useState } from "react";

function ImageToggle() {
  const [show, setShow] = useState(false);

  return (
    <>
      <h2>Task 16: Image Toggle</h2>
      <button onClick={() => setShow(!show)}>Toggle Image</button>

      {show && (
        <img
          src="/photo.jpg"
          alt="sample"
        />
      )}
    </>
  );
}

export default ImageToggle;
