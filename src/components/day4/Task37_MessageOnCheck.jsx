import React, { useState } from "react";

const Task37_MessageOnCheck = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <h2>Task 37: Show Message on Checkbox Check</h2>

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {checked && <p>Checkbox is checked!</p>}
    </div>
  );
};

export default Task37_MessageOnCheck;
