import React, { useState } from "react";

function DisabledForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const isDisabled = !name || !email;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted: ${name}, ${email}`);
    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>38. Disabled Form</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button type="submit" disabled={isDisabled}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default DisabledForm;
