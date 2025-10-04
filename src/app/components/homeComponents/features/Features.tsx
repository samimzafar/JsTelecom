import React from "react";
import "./features.css";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: "/icon-download.png",
      title: "Unlimited Data",
      description: "Enjoy ultra-fast downloads, seamless streaming, and smooth gaming",
    },
    {
      icon: "/icon-uptime.png",
      title: "Reliable 99% Uptime",
      description: "Count on a stable connection with our industry-leading uptime guarantee.",
    },
    {
      icon: "/icon-support.png",
      title: "24/7 Expert Support",
      description: "Our support team is here anytime you need assistance, day or night.",
    },
  ];

  return (
    <div className="features-container">
      <h1 className="features-heading">Get Ready for Ultra Speed Internet</h1>
      <p className="features-subtitle">
        Embrace the future of connectivity with JS Telecom's revolutionary gigabit internet service. We're transforming your digital experience with cutting-edge technology that delivers unprecedented speed and reliability to every household.
      </p>
      
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <img 
              src={feature.icon} 
              alt={feature.title}
              className="feature-icon"
            />
            <h2 className="feature-title">{feature.title}</h2>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
