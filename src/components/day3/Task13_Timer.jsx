import React, { useState, useEffect, useRef } from "react";

function Task13_Timer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>13. Timer</h2>
      <p>Time: {time}s</p>
      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)} style={{ marginLeft: "5px" }}>Pause</button>
      <button onClick={reset} style={{ marginLeft: "5px" }}>Reset</button>
    </div>
  );
}

export default Task13_Timer;
