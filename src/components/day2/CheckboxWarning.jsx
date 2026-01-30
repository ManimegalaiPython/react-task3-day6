import { useState } from "react";

function CheckboxWarning() {
  const [checked, setChecked] = useState(false);

  return (
    <>
      <h2>Task 12: Checkbox Warning</h2>
      <input
        type="checkbox"
        onChange={(e) => setChecked(e.target.checked)}
      />
      <label> Show Warning</label>

      {checked && <p style={{ color: "red" }}>⚠ Warning Message</p>}
    </>
  );
}

export default CheckboxWarning;
