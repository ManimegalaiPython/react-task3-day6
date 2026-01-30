import React from "react";
import Task28_ReusableCard from "./Task28_ReusableCard";

const Task29_CardWithData = () => {
  const data = { title: "Card Title", content: "This is card content" };

  return (
    <div>
      <h2>Task 29: Card With Data</h2>
      <Task28_ReusableCard title={data.title} content={data.content} />
    </div>
  );
};

export default Task29_CardWithData;
