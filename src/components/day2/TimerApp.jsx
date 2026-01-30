import React, { useState, useEffect, useRef } from "react";

function TimerApp() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const start = () => {
    if (!timerRef.current) {
      timerRef.current = setInterval(() => setTime(prev => prev + 1), 1000);
    }
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current); // cleanup on unmount
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>45. Timer App</h2>
      <p>Time: {time} s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop} style={{ marginLeft: "10px" }}>Stop</button>
    </div>
  );
}

export default TimerApp;
