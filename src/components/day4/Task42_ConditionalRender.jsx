import React, { useState } from "react";

const Task42_ConditionalRender = () => {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>Task42-42.Render component conditionally.</h2>
      <button onClick={() => setShow(!show)}>Toggle Component</button>
      {show && <p>This is conditionally rendered!</p>}
    </div>
  );
};

export default Task42_ConditionalRender;
