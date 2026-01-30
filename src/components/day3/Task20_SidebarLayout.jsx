import React, { useState } from "react";

function Task20_SidebarLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: "flex", height: "200px", border: "1px solid #ccc", padding: "10px" }}>
      <div style={{
        width: collapsed ? "50px" : "150px",
        background: "#eee",
        transition: "width 0.3s",
        padding: "5px"
      }}>
        Sidebar
      </div>
      <div style={{ flex: 1, padding: "10px" }}>
        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "Expand" : "Collapse"}
        </button>
        <p>Main Content Area</p>
      </div>
    </div>
  );
}

export default Task20_SidebarLayout;
