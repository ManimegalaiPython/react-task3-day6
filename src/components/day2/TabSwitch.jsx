import React, { useState } from "react";

function TabSwitch() {
  const [activeTab, setActiveTab] = useState("Home");

  const tabs = ["Home", "Profile", "Settings"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>30. Tab Switch</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "5px 15px",
              background: activeTab === tab ? "#333" : "#f5f5f5",
              color: activeTab === tab ? "#f5f5f5" : "#333",
              border: "1px solid #333",
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>
        <p>Active Tab: {activeTab}</p>
      </div>
    </div>
  );
}

export default TabSwitch;
