import React, { useState } from "react";

export default function Task9_IncreaseNumber() {
  const [number, setNumber] = useState(0);
  return (
    <div>
      <h2>Task 9: Increase Number</h2>
      <p>Number: {number}</p>
      <button onClick={() => setNumber(number + 1)}>Increase</button>
    </div>
  );
}
