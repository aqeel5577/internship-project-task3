import { useState } from "react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields.");
      return;
    }

    setSuccess("🎉 Thank you! Your message has been sent successfully.");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="contact" id="contact" data-aos="zoom-in">

      <h2>Contact Us</h2>

      <p className="contact-subtitle">
        We'd love to hear from you.
      </p>

      <form onSubmit={handleSubmit} className="contact-form">

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="6"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

      {success && (
        <p className="success-message">
          {success}
        </p>
      )}

    </section>
  );
}

export default Contact;