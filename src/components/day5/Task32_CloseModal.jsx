import React, { useState } from "react";

const Task32_CloseModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h2>Task 32: Close Modal on Button Click</h2>
      <button onClick={() => setOpen(true)}>Show Modal</button>

      {open && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "5px" }}>
            <p>Click button to close modal</p>
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task32_CloseModal;
