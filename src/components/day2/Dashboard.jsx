import React from "react";

function Dashboard() {
  const cards = [
    { title: "Users", number: 120 },
    { title: "Orders", number: 45 },
    { title: "Revenue", number: 5000 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>48. Dashboard</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {cards.map((c, i) => (
          <div key={i} style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h3>{c.title}</h3>
            <p>{c.number}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
