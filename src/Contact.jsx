import SmokeCursor from "./Cursor";
import Picture from "./remove back.png";
import "./Contact.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Portfolio Contact from ${form.name}`;

    const body = `
Name: ${form.name}
Email: ${form.email}

Message:
${form.message}
`;

    const mailto = `mailto:abdulhafiz091181@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <>
      <SmokeCursor />
      <div id="logoSlide">
        <h1>
          {" "}
          <img id="profile-image" src={Picture} alt="" width="100%" /> Front-end
          Developer
        </h1>

        <div id="listLink">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact" className="Active">
              Contact
            </Link>
          </nav>
        </div>
      </div>
      <section className="contact">
        {/* LEFT */}
        <div className="contact-left">
          <div className="contact-logo">
            <span>&lt;/&gt;</span>
            <h2>Abdulhafiz</h2>
          </div>

          <p className="contact-label">GET IN TOUCH</p>

          <h1>
            Let's Build
            <span> Something Great.</span>
          </h1>

          <p className="contact-description">
            Have a project, idea, or opportunity? I'd love to hear from you.
            Let's create something amazing together.
          </p>

          <div className="contact-info">
            <div className="info">
              <div className="info-icon">✉</div>

              <div>
                <small>Email</small>
                <p>abdulhafiz091181@gmail.com</p>
              </div>
            </div>

            <div className="info">
              <div className="info-icon">📍</div>

              <div>
                <small>Location</small>
                <p>Ethiopia</p>
              </div>
            </div>

            <div className="info">
              <div className="info-icon">💻</div>

              <div>
                <small>Availability</small>
                <p>Available for freelance work</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-right">
          <div className="contact-title">
            <span>01</span>
            <h2>Contact Me</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Your Name</label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="input-group">
              <label>Message</label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="6"
                required
              />
            </div>

            <button type="submit">
              Send Message
              <span>→</span>
            </button>
          </form>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="social-section">
          <div className="social-line"></div>

          <p>Follow Me</p>

          <div className="social-links">
            <a
              href="https://github.com/gop290"
              target="_blank"
              rel="noopener noreferrer"
            >
              &lt;/&gt;
            </a>

            <a href="#" target="_blank" rel="noopener noreferrer">
              in
            </a>

            <a href="#" target="_blank" rel="noopener noreferrer">
              𝕏
            </a>

            <a href="#" target="_blank" rel="noopener noreferrer">
              ▶
            </a>

            <a href="#" target="_blank" rel="noopener noreferrer">
              ◎
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
