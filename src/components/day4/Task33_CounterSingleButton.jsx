// Task Name: Counter with Single Increment Button (Task33)

import React, { useState } from "react";

const Task33_CounterSingleButton = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task-33.Task Name: Counter with Single Increment Button.</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default Task33_CounterSingleButton;
