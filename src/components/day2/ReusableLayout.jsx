import React from "react";

function ReusableLayout({ sidebarItems, children }) {
  return (
    <div style={{ display: "flex", padding: "20px" }}>
      <div style={{ width: "200px", borderRight: "1px solid #ccc", paddingRight: "10px" }}>
        {sidebarItems.map((item, i) => (
          <div key={i} style={{ marginBottom: "10px" }}>{item}</div>
        ))}
      </div>
      <div style={{ flex: 1, paddingLeft: "10px" }}>
        {children || <p>Main Content Area</p>}
      </div>
    </div>
  );
}

export default ReusableLayout;
