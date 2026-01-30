import React, { useState } from "react";

function Task46_ConfirmModal() {
  const [open, setOpen] = useState(false);

  const confirmAction = () => {
    alert("Confirmed!");
    setOpen(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>46. Confirm Modal</h2>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "5px" }}>
            <p>Are you sure?</p>
            <button onClick={confirmAction}>Yes</button>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "5px" }}>No</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Task46_ConfirmModal;
