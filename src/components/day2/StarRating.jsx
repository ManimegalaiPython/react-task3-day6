import React, { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>32. Star Rating</h2>
      {[1,2,3,4,5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "30px",
            cursor: "pointer",
            color: star <= rating ? "gold" : "gray"
          }}
          onClick={() => setRating(star)}
        >★</span>
      ))}
      <p>Your rating: {rating}</p>
    </div>
  );
}

export default StarRating;
