
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setSuccess("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    try {
      const previousMessages = JSON.parse(
        localStorage.getItem("contact-messages") || "[]"
      );

      const newMessage = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString()
      };

      localStorage.setItem(
        "contact-messages",
        JSON.stringify([...previousMessages, newMessage])
      );

      setFormData({
        name: "",
        email: "",
        message: ""
      });

      setSuccess("Your message has been saved successfully!");
    } catch {
      setSuccess("Unable to save your message. Please try again.");
    }
  }

  return (
    <section className="page container narrow-page">
      <div className="page-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p className="lead">
          Have a question or suggestion? Send us a message.
        </p>
      </div>

      <div className="contact-layout">
        <div className="content-card contact-info">
          <span className="contact-icon">✉️</span>
          <h2>We would love to hear from you.</h2>
          <p>
            Use the contact form to share your feedback,
            questions or suggestions about WeatherWise.
          </p>
        </div>

        <form className="content-card contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Send Message →
          </button>

          {success && (
            <p className="success-message" role="status">
              {success}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
