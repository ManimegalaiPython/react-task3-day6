import React, { useState } from "react";

const Task18_MessageOnCount = () => {
  const [items, setItems] = useState(["A", "B", "C", "D", "E", "F"]);

  return (
    <div>
      <h2>Task 18: Message on Count</h2>
      <p>Total Items: {items.length}</p>
      {items.length > 5 && <p style={{ color: "red" }}>Item count exceeds 5!</p>}
    </div>
  );
};

export default Task18_MessageOnCount;
