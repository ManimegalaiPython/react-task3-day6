import React, { useState } from "react";

const Task38_DropdownDisplay = () => {
  const [value, setValue] = useState("");

  return (
    <div>
      <h2>Task 38: Display Selected Dropdown Value</h2>

      <select onChange={(e) => setValue(e.target.value)}>
        <option value="">Select</option>
        <option value="Apple">Apple</option>
        <option value="Banana">Banana</option>
        <option value="Orange">Orange</option>
      </select>
      {value && <p>You selected: {value}</p>}
    </div>
  );
};

export default Task38_DropdownDisplay;
