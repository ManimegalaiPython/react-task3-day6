import React, { useState } from "react";

function Notification() {
  const [show, setShow] = useState(false);

  const handleShow = () => {
    setShow(true);
    setTimeout(() => setShow(false), 3000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>37. Notification Alert</h2>
      <button onClick={handleShow}>Show Notification</button>
      {show && (
        <div style={{
          marginTop: "10px",
          padding: "10px",
          background: "lightgreen",
          borderRadius: "5px"
        }}>
          This is a notification!
        </div>
      )}
    </div>
  );
}

export default Notification;
