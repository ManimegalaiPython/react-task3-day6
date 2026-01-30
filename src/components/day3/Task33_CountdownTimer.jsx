import React, { useState, useEffect } from "react";

function Task33_CountdownTimer() {
  const [time, setTime] = useState(60); // 60 seconds countdown

  useEffect(() => {
    if(time <= 0) return;
    const timer = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [time]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>33. Countdown Timer</h2>
      <p>Time Remaining: {time}s</p>
    </div>
  );
}

export default Task33_CountdownTimer;
