import React, { useState } from "react";

function Task29_QuizApp() {
  const question = "What is 2 + 2?";
  const options = ["3", "4", "5"];
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(null);

  const submit = () => setScore(selected === "4" ? 1 : 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>29. Quiz App</h2>
      <p>{question}</p>
      {options.map((o) => (
        <div key={o}>
          <label>
            <input type="radio" name="quiz" value={o} onChange={(e) => setSelected(e.target.value)} />
            {o}
          </label>
        </div>
      ))}
      <button onClick={submit} style={{ marginTop: "5px" }}>Submit</button>
      {score !== null && <p>Score: {score}</p>}
    </div>
  );
}

export default Task29_QuizApp;
