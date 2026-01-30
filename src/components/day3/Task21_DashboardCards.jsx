import React from "react";

function Task21_Dashboard() {
  const stats = [
    { label: "Users", value: 120 },
    { label: "Orders", value: 75 },
    { label: "Revenue", value: "$1,200" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>21. Simple Dashboard</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {stats.map((s, i) => (
          <div key={i} style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task21_Dashboard;
