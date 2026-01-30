import React, { useState } from "react";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBMI] = useState(null);

  const calculateBMI = () => {
    if(weight && height){
      const bmiValue = (weight / ((height/100) ** 2)).toFixed(2);
      setBMI(bmiValue);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>43. BMI Calculator</h2>
      <input type="number" placeholder="Weight (kg)" value={weight} onChange={e=>setWeight(e.target.value)} />
      <input type="number" placeholder="Height (cm)" value={height} onChange={e=>setHeight(e.target.value)} style={{marginLeft:"10px"}} />
      <button onClick={calculateBMI} style={{marginLeft:"10px"}}>Calculate</button>
      {bmi && <p>Your BMI: {bmi}</p>}
    </div>
  );
}

export default BMICalculator;
