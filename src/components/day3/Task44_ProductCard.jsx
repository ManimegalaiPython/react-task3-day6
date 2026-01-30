import React from "react";

function Task44_ProductCard({ name = "Product", price = "$0", img }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "150px", textAlign: "center", borderRadius: "5px", margin: "5px" }}>
      {img && <img src={img} alt={name} width="100%" />}
      <h4>{name}</h4>
      <p>{price}</p>
    </div>
  );
}

export default Task44_ProductCard;
