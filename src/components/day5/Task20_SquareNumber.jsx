import React, { useState } from "react";

const Task20_SquareNumber = () => {
  const [number, setNumber] = useState("");

  return (
    <div>
      <h2>Task 20: Square Number</h2>
      <input
        type="number"
        value={number}
        onChange={e => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      {number && <p>Square: {number * number}</p>}
    </div>
  );
};

export default Task20_SquareNumber;
