import React, { useState } from "react";

const Task34_EvenOdd = () => {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkEvenOdd = () => {
    const num = parseInt(number, 10);
    if (!isNaN(num)) {
      setResult(num % 2 === 0 ? "Even" : "Odd");
    } else {
      setResult("");
    }
  };

  return (
    <div>
      <h2>Task34-Even or Odd Checker</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      <button onClick={checkEvenOdd}>Check</button>
      {result && <p>{number} is {result}</p>}
    </div>
  );
};

export default Task34_EvenOdd;
