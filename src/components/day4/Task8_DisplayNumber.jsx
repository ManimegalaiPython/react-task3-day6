import React, { useState } from "react";

export default function Task8_DisplayNumber() {
  const [number, setNumber] = useState(0);
  return (
    <div>
      <h2>Task 8: Display a Number</h2>
      <p>Number: {number}</p>
    </div>
  );
}
