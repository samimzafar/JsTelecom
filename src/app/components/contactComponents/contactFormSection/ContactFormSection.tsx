// ContactFormSection.tsx
"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import { FaBuilding, FaEnvelope, FaPhone } from "react-icons/fa";
import "./contactFormSection.css";

const ContactFormSection: React.FC = () => {
  interface FormData {
    name: string;
    email: string;
    mobile: string;
    address: string;
    message: string;
  }

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    mobile: "",
    address: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.message === "Email sent successfully") {
        setFeedbackMessage("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          address: "",
          message: "",
        });
      } else {
        setFeedbackMessage("Failed to send the message.");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          address: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Error:",error);
      setFeedbackMessage("Something went wrong.");
      setFormData({
        name: "",
        email: "",
        mobile: "",
        address: "",
        message: "",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-grid">
        <div className="contact-info">
          <span className="subtitle">RELIABLE CONNECTIVITY</span>
          <h2 className="main-title">
            We Offer The{" "}
            <span style={{ color: "#fa721b" }}>Highest-Quality Network</span>{" "}
            Connections
          </h2>
          <p className="description">
            Experience unparalleled network performance with our
            state-of-the-art infrastructure.
          </p>
          <div className="contact-details">
            <div className="info-box">
              <FaBuilding className="contact-icon" />
              <div className="info-text">
                <h3>Office Address</h3>
                <p>
                  Main GT Road Hakeemabad near Roots Milenium School, Nowshera
                  Cantonment, Pakistan
                </p>
              </div>
            </div>
            <div className="info-box">
              <FaEnvelope className="contact-icon" />
              <div className="info-text">
                <h3>Email Us</h3>
                <p>support@jstelecom.net</p>
              </div>
            </div>
            <div className="info-box">
              <FaPhone className="contact-icon" />
              <div className="info-text">
                <h3>Call Us</h3>
                <p>0316 5000059</p>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="address"
                placeholder="Your Address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
          {feedbackMessage && <p>{feedbackMessage}</p>}
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
