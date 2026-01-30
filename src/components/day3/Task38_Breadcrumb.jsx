import React from "react";

function Task38_Breadcrumb() {
  const path = ["Home", "Category", "Subcategory", "Product"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>38. Breadcrumb Navigation</h2>
      <nav>
        {path.map((p, i) => (
          <span key={i}>
            {p} {i < path.length - 1 && " > "}
          </span>
        ))}
      </nav>
    </div>
  );
}

export default Task38_Breadcrumb;
