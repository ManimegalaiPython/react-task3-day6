import React, { useState } from "react";

const Task42_TabSwitcher = () => {
  const [activeTab, setActiveTab] = useState("Tab1");

  return (
    <div>
      <h2>Task 42: Tab Switcher</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {["Tab1", "Tab2", "Tab3"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ fontWeight: activeTab === tab ? "bold" : "normal" }}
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
};

export default Task42_TabSwitcher;
