import React, { useState } from "react";

function Task43_TogglePassword() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>43. Toggle Password Input</h2>
      <input 
        type={show ? "text" : "password"} 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Password"
      />
      <button onClick={() => setShow(!show)} style={{ marginLeft: "5px" }}>
        {show ? "Hide" : "Show"}
      </button>
      <p>Value: {password}</p>
    </div>
  );
}

export default Task43_TogglePassword;
