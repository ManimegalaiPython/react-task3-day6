import React, { useState } from "react";

function Task8_FormValidation() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name required";
    if (!form.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) alert("Form submitted!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>8. Form Validation</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          {errors.name && <span style={{ color: "red" }}> {errors.name}</span>}
        </div>
        <div>
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          {errors.email && <span style={{ color: "red" }}> {errors.email}</span>}
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>Submit</button>
      </form>
    </div>
  );
}

export default Task8_FormValidation;
