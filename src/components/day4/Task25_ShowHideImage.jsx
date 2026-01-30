import React, { useState } from "react";

export default function Task25_ShowHideImage() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>Task 25: Show or Hide Image Using Button</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Image" : "Show Image"}
      </button>

      <br /><br />

      {show && (
        <img
          src="/image5.png"
          alt="Sample"
          width="150"
        />
      )}
    </div>
  );
}
