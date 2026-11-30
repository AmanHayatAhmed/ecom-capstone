import { useState } from "react";

const faqs = [
  { q: "How long does delivery take?", a: "Most orders arrive within 3 to 5 working days." },
  { q: "Can I return a product?", a: "Yes, returns are free within 7 days of delivery." },
  { q: "Which payment methods do you accept?", a: "UPI, cards, net banking and cash on delivery." },
];

function Faq() {
  // openIndex: which question is open. null means all are closed
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>

      {faqs.map((item, index) => (
        <div key={index} className="border-b py-3">
          {/* Clicking an open question closes it. Clicking another one opens that one */}
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full text-left font-medium flex justify-between"
          >
            {item.q}
            <span>{openIndex === index ? "−" : "+"}</span>
          </button>

          {/* The answer is shown only for the open question */}
          {openIndex === index && <p className="mt-2 text-gray-600">{item.a}</p>}
        </div>
      ))}
    </section>
  );
}

export default Faq;