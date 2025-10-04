"use client";
import React from "react";
import "./faq.css";
import Image from "next/image";
import Link from "next/link";

interface FAQItem {
  iconSrc: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    iconSrc: "/14.png",
    question: "How will I know which internet plan is suitable for me?",
    answer:
      "To determine the best internet plan for you, consider your specific needs such as the number of devices and usage type. You can also contact our customer service team for personalized recommendations based on your requirements.",
  },
  {
    iconSrc: "/15.png",
    question: "Does it include installation fees and services?",
    answer:
      "Yes, the package includes installation fees and services, ensuring a hassle-free setup for you.",
  },
  {
    iconSrc: "/16.png",
    question: "Is customer service available 24/7?",
    answer:
      "Yes, our customer service is available 24/7 to assist you with any questions or concerns you may have. We are committed to providing support whenever you need it.",
  },
];

const FAQ: React.FC = () => {
  return (
    <div className="faq-container">
      <h1 className="faq-title">FAQs</h1>
      <div className="faq-content">
        {faqItems.map((item, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-icon">
              <Image src={item.iconSrc} width={50} height={50} alt="logo" />
            </div>
            <h2 className="faq-question">{item.question}</h2>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </div>
      <Link href="/contact" className="faq-link">
        Contact Us
      </Link>
    </div>
  );
};

export default FAQ;
