import React, { useState } from "react";

function Task18_ControlledForm() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted: ${form.name}, ${form.email}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>18. Controlled Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
        <button type="submit" style={{ marginTop: "5px" }}>Submit</button>
      </form>
      <p>Current: {form.name} - {form.email}</p>
    </div>
  );
}

export default Task18_ControlledForm;
