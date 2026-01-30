import React, { useState } from "react";

function QuizApp() {
  const question = {
    text: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris"
  };

  const [selected, setSelected] = useState("");
  const [result, setResult] = useState("");

  const submit = () => {
    setResult(selected === question.answer ? "Correct!" : "Wrong!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>49. Quiz App</h2>
      <p>{question.text}</p>
      {question.options.map(opt => (
        <div key={opt}>
          <input type="radio" name="quiz" value={opt} onChange={e => setSelected(e.target.value)} />
          {opt}
        </div>
      ))}
      <button onClick={submit}>Submit</button>
      {result && <p>{result}</p>}
    </div>
  );
}

export default QuizApp;
