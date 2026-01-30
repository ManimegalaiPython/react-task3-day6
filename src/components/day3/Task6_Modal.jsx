import React, { useState } from "react";

function Task6_Modal() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>6. Modal Component</h2>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", minWidth: "300px" }}>
            <h3>Modal Title</h3>
            <p>This is a reusable modal.</p>
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Task6_Modal;
