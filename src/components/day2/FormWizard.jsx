import React, { useState } from "react";

function FormWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div style={{ padding: "20px" }}>
      <h2>46. Form Wizard</h2>
      {step === 1 && (
        <div>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
          <button onClick={next} style={{ marginLeft: "10px" }}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <button onClick={back}>Back</button>
          <button style={{ marginLeft: "10px" }} onClick={() => alert(JSON.stringify(formData))}>Submit</button>
        </div>
      )}
    </div>
  );
}

export default FormWizard;
