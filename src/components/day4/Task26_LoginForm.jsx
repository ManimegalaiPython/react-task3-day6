import React, { useState } from "react";

const Task26_LoginForm = () => {
  // Task 26: Login Form
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ padding: "10px" }}>
      <h2>Task 26: Login Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ marginRight: "5px" }}
        />

        <button type="submit">Login</button>
      </form>

      {submitted && (
        <p style={{ color: "green", marginTop: "10px" }}>
          Login submitted!
        </p>
      )}
    </div>
  );
};

export default Task26_LoginForm;
