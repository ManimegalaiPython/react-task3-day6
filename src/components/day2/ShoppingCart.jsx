import React, { useState } from "react";

function ShoppingCart() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>42. Shopping Cart</h2>
      <p>Items in cart: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add Item</button>
      <button onClick={() => setCount(count > 0 ? count - 1 : 0)} style={{ marginLeft: "10px" }}>
        Remove Item
      </button>
    </div>
  );
}

export default ShoppingCart;
