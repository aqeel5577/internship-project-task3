import { useState } from "react";

function FAQ() {
  const [open, setOpen] = useState(null);

  const toggleFAQ = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section className="faq" id="faq" data-aos="fade-up">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-item">
        <button className="faq-question" onClick={() => toggleFAQ(0)}>
          What is ShopEase?
        </button>

        {open === 0 && (
          <p className="faq-answer">
            ShopEase is a modern SaaS platform for managing products and business.
          </p>
        )}
      </div>

      <div className="faq-item">
        <button className="faq-question" onClick={() => toggleFAQ(1)}>
          Can I upgrade my plan?
        </button>

        {open === 1 && (
          <p className="faq-answer">
            Yes, you can upgrade your plan anytime.
          </p>
        )}
      </div>

      <div className="faq-item">
        <button className="faq-question" onClick={() => toggleFAQ(2)}>
          Is customer support available?
        </button>

        {open === 2 && (
          <p className="faq-answer">
            Yes, our support team is available 24/7.
          </p>
        )}
      </div>
    </section>
  );
}

export default FAQ;