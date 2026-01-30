import React, { useState } from "react";

function Task4_Counter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const updateCount = (val) => {
    setHistory([...history, count]);
    setCount(count + val);
  };
  const undo = () => {
    if (history.length > 0) {
      setCount(history[history.length - 1]);
      setHistory(history.slice(0, -1));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>4. Counter with Undo</h2>
      <p>Count: {count}</p>
      <button onClick={() => updateCount(1)}>+1</button>
      <button onClick={() => updateCount(-1)} style={{ marginLeft: "5px" }}>
        -1
      </button>
      <button onClick={undo} style={{ marginLeft: "5px" }}>
        Undo
      </button>
    </div>
  );
}

export default Task4_Counter;
