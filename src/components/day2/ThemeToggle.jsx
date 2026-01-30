import React, { useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark(!dark);

  return (
    <div
      style={{
        padding: "20px",
        background: dark ? "#333" : "#f5f5f5",
        color: dark ? "#f5f5f5" : "#333",
        minHeight: "100px",
      }}
    >
      <h2>27. Theme Toggle</h2>
      <button onClick={toggleTheme}>
        Switch to {dark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default ThemeToggle;
