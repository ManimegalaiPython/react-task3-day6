import React, { useState } from "react";

function Task9_Tabs() {
  const [active, setActive] = useState("Tab1");

  return (
    <div style={{ padding: "20px" }}>
      <h2>9. Tabs</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {["Tab1", "Tab2", "Tab3"].map(tab => (
          <button
            key={tab}
            style={{ fontWeight: active === tab ? "bold" : "normal" }}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>
        {active === "Tab1" && <p>Content for Tab 1</p>}
        {active === "Tab2" && <p>Content for Tab 2</p>}
        {active === "Tab3" && <p>Content for Tab 3</p>}
      </div>
    </div>
  );
}

export default Task9_Tabs;
