import React, { useState } from "react";

const Task45_TotalClicks = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Task-45.Display total number of clicks.</h2>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <p>Total Clicks: {count}</p>
    </div>
  );
};

export default Task45_TotalClicks;
