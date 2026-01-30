import React, { useState } from "react";

function DropdownMenu() {
  const options = ["Option 1", "Option 2", "Option 3"];
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>40. Dropdown Menu</h2>
      <button onClick={() => setOpen(!open)}>
        {selected || "Select an option"}
      </button>
      {open && (
        <ul style={{
          listStyle: "none",
          padding: "5px",
          margin: 0,
          border: "1px solid #ccc",
          width: "150px"
        }}>
          {options.map((option) => (
            <li
              key={option}
              style={{ padding: "5px", cursor: "pointer" }}
              onClick={() => handleSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropdownMenu;
