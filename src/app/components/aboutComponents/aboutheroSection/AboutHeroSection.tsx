import React from 'react';
import './aboutHeroSection.css';

const AboutHero: React.FC = () => {
    return (
        <div className="about-hero">
            <div className="hero-content">
                <span className="hero-subtitle">About JS Telecom</span>
                <h1 className="hero-title">Leading Internet Service Provider in KPK</h1>
                <p className="hero-description">
                    Since our establishment, JS Telecom has been at the forefront of digital connectivity
                    in Khyber Pakhtunkhwa. We're committed to bridging the digital divide and bringing
                    high-speed internet solutions to homes and businesses across the region.
                </p>
            </div>
        </div>
    );
};

export default AboutHero;
