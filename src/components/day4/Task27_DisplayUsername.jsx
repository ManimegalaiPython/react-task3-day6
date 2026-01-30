import React, { useState } from "react";

const Task27_DisplayUsername = () => {
  // Task 27: Display Username
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ padding: "10px" }}>
      <h2>Task 27: Display Username</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ marginRight: "5px" }}
        />

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <p style={{ marginTop: "10px", color: "green" }}>
          Username: <strong>{username}</strong>
        </p>
      )}
    </div>
  );
};

export default Task27_DisplayUsername;
