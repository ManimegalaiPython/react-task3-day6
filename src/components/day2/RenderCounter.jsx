import React, { useState, useRef } from "react";

function RenderCounter() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(1); // start at 1 for initial render

  renderCount.current += 1;

  return (
    <div style={{ padding: "20px" }}>
      <h2>36. Render Counter</h2>
      <p>Component rendered: {renderCount.current} times</p>
      <button onClick={() => setCount(count + 1)}>Update State</button>
    </div>
  );
}

export default RenderCounter;
