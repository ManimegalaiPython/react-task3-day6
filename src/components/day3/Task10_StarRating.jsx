import React, { useState } from "react";

function Task10_StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>10. Star Rating</h2>
      {[1,2,3,4,5].map(star => (
        <span
          key={star}
          style={{ fontSize: "24px", cursor: "pointer", color: (hover || rating) >= star ? "gold" : "gray" }}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}
      <p>Your Rating: {rating}</p>
    </div>
  );
}

export default Task10_StarRating;
