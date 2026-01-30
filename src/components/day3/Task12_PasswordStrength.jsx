import React, { useState } from "react";

function Task12_PasswordStrength() {
  const [password, setPassword] = useState("");
  const strength = password.length > 8 ? "Strong" : password.length > 4 ? "Medium" : "Weak";

  return (
    <div style={{ padding: "20px" }}>
      <h2>12. Password Strength Checker</h2>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <p>Strength: {strength}</p>
    </div>
  );
}

export default Task12_PasswordStrength;
