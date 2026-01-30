import React, { useState } from "react";

function Task40_ResponsiveNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>40. Responsive Navbar</h2>
      <button onClick={() => setOpen(!open)}>Menu</button>
      {open && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      )}
    </div>
  );
}

export default Task40_ResponsiveNavbar;
