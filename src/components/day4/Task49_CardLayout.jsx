import React from "react";

const Card = ({ title, desc }) => (
  <div style={{ border: "1px solid #ccc", padding: "20px", margin: "10px", width: "200px" }}>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

const Task49_CardLayout = () => {
  const cards = [
    { title: "Card 1", desc: "This is card 1" },
    { title: "Card 2", desc: "This is card 2" },
    { title: "Card 3", desc: "This is card 3" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <h2>Task-49.Create a simple card layout.
</h2>
      {cards.map((c, i) => <Card key={i} {...c} />)}
    </div>
  );
};

export default Task49_CardLayout;
