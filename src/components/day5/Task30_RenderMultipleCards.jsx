import React from "react";
import Task28_ReusableCard from "./Task28_ReusableCard";

const Task30_RenderMultipleCards = () => {
  const data = [
    { title: "Card 1", content: "Content 1" },
    { title: "Card 2", content: "Content 2" },
    { title: "Card 3", content: "Content 3" },
  ];

  return (
    <div>
      <h2>Task 30: Render Multiple Cards</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {data.map((item, index) => (
          <Task28_ReusableCard
            key={index}
            title={item.title}
            content={item.content}
          />
        ))}
      </div>
    </div>
  );
};

export default Task30_RenderMultipleCards;
