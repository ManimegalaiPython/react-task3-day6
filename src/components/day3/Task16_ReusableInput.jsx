import React, { useState } from "react";

function Task16_ReusableInput({ label = "Input", required = false }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    if (required && !e.target.value) setError(`${label} is required`);
    else setError("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>16. Reusable Input</h2>
      <label>{label}:</label>
      <input type="text" value={value} onChange={handleChange} style={{ marginLeft: "5px" }} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Value: {value}</p>
    </div>
  );
}

export default Task16_ReusableInput;
