import React, { useState } from "react";

export default function Task11_ResetNumber() {
  const [number, setNumber] = useState(5);
  return (
    <div>
      <h2>Task 11: Reset Number to Zero</h2>
      <p>Number: {number}</p>
      <button onClick={() => setNumber(0)}>Reset</button>
    </div>
  );
}
