import React, { useState } from "react";

function Task34_FormReset() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleReset = () => setForm({ name: "", email: "" });

  return (
    <div style={{ padding: "20px" }}>
      <h2>34. Form Reset</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      <button onClick={handleReset} style={{ marginTop: "5px" }}>Reset</button>
      <p>Values: {form.name} - {form.email}</p>
    </div>
  );
}

export default Task34_FormReset;
