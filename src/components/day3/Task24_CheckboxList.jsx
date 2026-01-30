import React, { useState } from "react";

function Task24_CheckboxList() {
  const items = ["Item 1", "Item 2", "Item 3"];
  const [checked, setChecked] = useState([]);

  const toggleAll = () => {
    if (checked.length === items.length) setChecked([]);
    else setChecked([...items]);
  };

  const toggleItem = (item) => {
    if (checked.includes(item)) setChecked(checked.filter((i) => i !== item));
    else setChecked([...checked, item]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>24. Checkbox List</h2>
      <label>
        <input type="checkbox" checked={checked.length === items.length} onChange={toggleAll} />
        Select All
      </label>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" checked={checked.includes(item)} onChange={() => toggleItem(item)} />
              {item}
            </label>
          </li>
        ))}
      </ul>
      <p>Selected: {checked.join(", ")}</p>
    </div>
  );
}

export default Task24_CheckboxList;
