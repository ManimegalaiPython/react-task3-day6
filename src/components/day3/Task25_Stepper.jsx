import React, { useState } from "react";

function Task25_Stepper() {
  const [step, setStep] = useState(1);

  return (
    <div style={{ padding: "20px" }}>
      <h2>25. Stepper</h2>
      <p>Step {step}</p>
      {step === 1 && <p>Step 1 Content</p>}
      {step === 2 && <p>Step 2 Content</p>}
      {step === 3 && <p>Step 3 Content</p>}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setStep((s) => Math.max(1, s - 1))}>Back</button>
        <button onClick={() => setStep((s) => Math.min(3, s + 1))} style={{ marginLeft: "5px" }}>Next</button>
      </div>
    </div>
  );
}

export default Task25_Stepper;
