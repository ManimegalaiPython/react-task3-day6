import React, { useState } from "react";

const Task43_HighlightActiveTab = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Home", "Profile", "Settings"];

  return (
    <div>
      <h2>Task 43: Highlight Active Tab</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            style={{
              backgroundColor: activeTab === i ? "#4CAF50" : "#e0e0e0",
              color: activeTab === i ? "#fff" : "#000"
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <p>Selected Tab: {tabs[activeTab]}</p>
    </div>
  );
};

export default Task43_HighlightActiveTab;
