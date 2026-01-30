import React, { useState } from "react";

function FAQAccordion() {
  const faqs = [
    { question: "What is React?", answer: "A JavaScript library for building UI." },
    { question: "What is useState?", answer: "A React Hook for state management." },
    { question: "What is JSX?", answer: "A syntax to write HTML in JS." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>39. FAQ Accordion</h2>
      {faqs.map((faq, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <div
            style={{ cursor: "pointer", fontWeight: "bold" }}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {faq.question}
          </div>
          {openIndex === i && (
            <div style={{ paddingLeft: "10px" }}>{faq.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQAccordion;
