import React, { useState, useEffect } from "react";

const Task36_ChangeDocumentTitle = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Task 36: Change Document Title</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Current Count: {count}</p>
    </div>
  );
};

export default Task36_ChangeDocumentTitle;
