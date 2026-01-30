import React, { useState } from "react";

function Task14_Accordion() {
  const faqs = [
    { question: "What is React?", answer: "A JavaScript library for UI" },
    { question: "What is JSX?", answer: "JavaScript + HTML syntax" },
    { question: "What is a component?", answer: "Reusable UI element" },
  ];
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>14. Accordion FAQ</h2>
      {faqs.map((faq, i) => (
        <div key={i}>
          <h4
            style={{ cursor: "pointer" }}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {faq.question}
          </h4>
          {openIndex === i && <p>{faq.answer}</p>}
        </div>
      ))}
    </div>
  );
}

export default Task14_Accordion;
