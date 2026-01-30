import React, { useState } from "react";

export default function Task10_DecreaseNumber() {
  const [number, setNumber] = useState(10);
  return (
    <div>
      <h2>Task 10: Decrease Number</h2>
      <p>Number: {number}</p>
      <button onClick={() => setNumber(number - 1)}>Decrease</button>
    </div>
  );
}
