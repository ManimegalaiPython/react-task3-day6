import React, { useState, useEffect } from "react";

function Task5_ThemeSwitcher() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div style={{ padding: "20px", background: dark ? "#333" : "#fff", color: dark ? "#fff" : "#000" }}>
      <h2>5. Theme Switcher</h2>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}

export default Task5_ThemeSwitcher;
