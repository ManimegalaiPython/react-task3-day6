import React, { useState } from "react";

const Task2_DisableDecrement = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task 2: Disable Decrement at Zero</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>-</button>
    </div>
  );
};

export default Task2_DisableDecrement;
