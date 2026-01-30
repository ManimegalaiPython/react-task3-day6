import React, { useState } from "react";

const Task31_ShowHideModal = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h2>Task 31: Show/Hide Modal</h2>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      {showModal && (
        <div style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex", justifyContent: "center", alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "5px" }}>
            <h3>Modal Content</h3>
            <p>This is a modal window.</p>
            <button onClick={() => setShowModal(false)}>Close Modal</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task31_ShowHideModal;
