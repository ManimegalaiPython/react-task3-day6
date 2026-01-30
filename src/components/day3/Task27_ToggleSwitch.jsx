import React, { useState } from "react";

function Task27_ToggleSwitch() {
  const [on, setOn] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>27. Toggle Switch</h2>
      <div
        onClick={() => setOn(!on)}
        style={{
          width: "50px",
          height: "25px",
          borderRadius: "15px",
          background: on ? "green" : "gray",
          cursor: "pointer",
          position: "relative"
        }}
      >
        <div style={{
          width: "23px",
          height: "23px",
          borderRadius: "50%",
          background: "#fff",
          position: "absolute",
          top: "1px",
          left: on ? "26px" : "1px",
          transition: "0.2s"
        }}></div>
      </div>
      <p>Status: {on ? "On" : "Off"}</p>
    </div>
  );
}

export default Task27_ToggleSwitch;
