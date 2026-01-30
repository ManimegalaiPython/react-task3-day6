import React, { useState } from "react";

const Task1_Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task 1: Create a Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
};

export default Task1_Counter;
