import React, { useState } from "react";

const Task34_ShowSelectedValue = () => {
  const [value, setValue] = useState("");
  const options = ["Red", "Green", "Blue"];

  return (
    <div>
      <h2>Task 34: Show Selected Dropdown Value</h2>
      <select onChange={(e) => setValue(e.target.value)} value={value}>
        <option value="">Select Color</option>
        {options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
      </select>
      {value && <p>Selected: {value}</p>}
    </div>
  );
};

export default Task34_ShowSelectedValue;
