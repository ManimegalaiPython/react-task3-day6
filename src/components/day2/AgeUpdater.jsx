import { useState } from "react";

function AgeUpdater() {
  const [age, setAge] = useState(20);

  return (
    <>
      <h2>Task 13: Age Updater</h2>
      <p>Age: {age}</p>
      <button onClick={() => setAge(age + 1)}>Increase Age</button>
    </>
  );
}

export default AgeUpdater;
