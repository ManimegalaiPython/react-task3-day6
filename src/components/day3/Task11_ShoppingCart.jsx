import React, { useState } from "react";

function Task11_ShoppingCart() {
  const [cart, setCart] = useState([]);
  const products = ["Apple", "Banana", "Orange", "Mango"];

  const addItem = (item) => setCart([...cart, item]);
  const removeItem = (index) => setCart(cart.filter((_, i) => i !== index));

  return (
    <div style={{ padding: "20px" }}>
      <h2>11. Shopping Cart</h2>
      <div>
        <h3>Products:</h3>
        {products.map((p, i) => (
          <button key={i} onClick={() => addItem(p)} style={{ margin: "5px" }}>
            Add {p}
          </button>
        ))}
      </div>
      <div>
        <h3>Cart:</h3>
        <ul>
          {cart.map((item, i) => (
            <li key={i}>
              {item} <button onClick={() => removeItem(i)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Task11_ShoppingCart;
