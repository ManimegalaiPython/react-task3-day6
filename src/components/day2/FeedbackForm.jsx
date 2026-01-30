import React, { useState } from "react";

function FeedbackForm() {
  const [emoji, setEmoji] = useState("");

  const emojis = ["😀", "😐", "😞"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>47. Feedback Form</h2>
      {emojis.map(e => (
        <button
          key={e}
          style={{ fontSize: "24px", marginRight: "10px", background: emoji === e ? "#ddd" : "#fff" }}
          onClick={() => setEmoji(e)}
        >
          {e}
        </button>
      ))}
      {emoji && <p>You selected: {emoji}</p>}
    </div>
  );
}

export default FeedbackForm;
