import React from 'react';
import "./aboutServices.css";

const AboutServices: React.FC = () => {
  // Define an array of services
  const services: string[] = [
    "High-Speed Internet",
    "Home and Business Solutions",
    "24/7 Customer Support",
    "Customizable Internet Packages"
  ];

  return (
    <div className="services-section">
      <h2>Our Services</h2>
      <ul>
        {services.map((service, index) => (
          <li key={index}>
            <span className="tick-icon">✔️</span> {service}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AboutServices;
