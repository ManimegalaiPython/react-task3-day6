import React from "react";

const Task30_RenderMultipleCards = () => {
  const products = [
    {
      id: 1,
      title: "Chocolate Cake",
      description: "Rich chocolate dessert",
      price: 450
    },
    {
      id: 2,
      title: "Strawberry Pastry",
      description: "Fresh cream and strawberry",
      price: 280
    },
    {
      id: 3,
      title: "Vanilla Cupcake",
      description: "Soft vanilla cupcake",
      price: 150
    }
  ];

  return (
    <div>
      <h3>Task 30: Render Multiple Cards</h3>

      <div style={{ display: "flex", gap: "16px" }}>
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "16px",
              width: "260px",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <p>
              <strong>Price:</strong> ₹{item.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task30_RenderMultipleCards;
