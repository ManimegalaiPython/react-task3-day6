import React, { useState } from "react";

function Task17_AlertSystem() {
  const [alerts, setAlerts] = useState([]);

  const addAlert = () => {
    const id = Date.now();
    setAlerts([...alerts, { id, message: "This is an alert!" }]);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 3000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>17. Alert System</h2>
      <button onClick={addAlert}>Show Alert</button>
      <div>
        {alerts.map((alert) => (
          <div
            key={alert.id}
            style={{
              marginTop: "10px",
              padding: "5px",
              background: "#f8d7da",
              color: "#721c24",
              borderRadius: "4px",
            }}
          >
            {alert.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task17_AlertSystem;
