"use client";
import React, { useEffect } from "react";
import "./homeSection.css";
import Image from "next/image";

const HomeSection: React.FC = () => {
  useEffect(() => {
    const textElement = document.querySelector(".text-content") as HTMLElement;
    if (textElement) {
      textElement.classList.add("slide-in");
    }
  }, []);

  return (
    <div className="home-section">
      {/* Dark overlay for better contrast */}
      <div className="overlay"></div>

      <div className="content-container">
        <div className="text-content">
          <h1>Say GoodBye To Slow Internet</h1>
          <p>
            Ab sab chalega with JS Telecom's broadband
            <br />
            Fast.Secure.Reliable
          </p>
          <button className="connect-btn">Connect Here</button>
        </div>

        <div className="image-container">
          <Image
            src="/1a.png"
            alt="Network"
            className="network-image"
            width={300}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default HomeSection;
