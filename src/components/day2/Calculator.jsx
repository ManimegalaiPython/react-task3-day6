import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  return (
    <>
      <h2>Task 20: Simple Calculator</h2>

      <input
        type="number"
        placeholder="Number 1"
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Number 2"
        onChange={(e) => setNum2(e.target.value)}
      />

      <div>
        <button onClick={() => setResult(Number(num1) + Number(num2))}>+</button>
        <button onClick={() => setResult(Number(num1) - Number(num2))}>−</button>
        <button onClick={() => setResult(Number(num1) * Number(num2))}>×</button>
        <button onClick={() => setResult(Number(num1) / Number(num2))}>÷</button>
      </div>

      {result !== null && <p>Result: {result}</p>}
    </>
  );
}

export default Calculator;
