
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    try {
      const existingMessages = JSON.parse(
        localStorage.getItem("contact-messages") || "[]"
      );

      const newMessage = {
        id: Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
        date: new Date().toLocaleString()
      };

      const updatedMessages = [
        ...existingMessages,
        newMessage
      ];

      localStorage.setItem(
        "contact-messages",
        JSON.stringify(updatedMessages)
      );

      setFormData({
        name: "",
        email: "",
        message: ""
      });

      setSubmitted(true);

    } catch (error) {
      alert("Unable to save your message. Please try again.");
    }
  }

  return (
    <section className="page container narrow-page">

      <p className="eyebrow">GET IN TOUCH</p>

      <h1>Contact Us</h1>

      <p className="lead">
        Have a question or suggestion about WeatherWise?
        Please complete the form below to contact us.
      </p>

      <form
        className="contact-form content-card"
        onSubmit={handleSubmit}
      >

        <div className="form-field">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="message">Your Message</label>

          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button
          className="primary-button"
          type="submit"
        >
          Submit Message
        </button>

        {submitted && (
          <p className="success-message" role="status">
            Your message has been submitted successfully!
          </p>
        )}

      </form>

    </section>
  );
}

export default Contact;
