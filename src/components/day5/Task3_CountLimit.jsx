import React, { useState } from "react";

const Task3_CountLimit = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task 3: Show "Count Reached Limit"</h2>
      <p>Count: {count}</p>
      {count > 10 && <p style={{ color: "red" }}>Count reached limit</p>}
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
};

export default Task3_CountLimit;
