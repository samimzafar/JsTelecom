import React, { JSX } from 'react';
import './aboutMission.css';
import { FaRocket, FaUsers, FaLightbulb, FaChartLine } from 'react-icons/fa';

// Define interfaces for the mission header, statement, and values
interface MissionHeader {
    subtitle: string;
    title: string;
}

interface MissionStatement {
    title: string;
    description: string;
}

interface Value {
    icon: JSX.Element;
    title: string;
    description: string;
}

const AboutMission: React.FC = () => {
    const missionHeader: MissionHeader = {
        subtitle: "OUR MISSION & VALUES",
        title: "Connecting KPK with Next-Generation Internet Solutions"
    };

    const missionStatement: MissionStatement = {
        title: "Our Mission Statement",
        description: "To revolutionize internet connectivity in Khyber Pakhtunkhwa by delivering reliable, high-speed internet services that empower businesses and individuals to thrive in the digital age. We are committed to bridging the digital divide and fostering technological advancement in our region."
    };

    const values: Value[] = [
        {
            icon: <FaRocket className="value-icon" />,
            title: "Innovation",
            description: "Continuously evolving our infrastructure and services to provide cutting-edge internet."
        },
        {
            icon: <FaUsers className="value-icon" />,
            title: "Customer Focus",
            description: "Putting our customers first with responsive support and tailored solutions that exceed expectations."
        },
        {
            icon: <FaLightbulb className="value-icon" />,
            title: "Excellence",
            description: "Maintaining the highest standards of service quality and technical expertise."
        },
        {
            icon: <FaChartLine className="value-icon" />,
            title: "Growth",
            description: "Expanding our network reach while developing our team to serve more communities across KPK."
        }
    ];

    return (
        <div className="mission-container">
            {/* Mission Header */}
            <div className="mission-header">
                <span className="mission-subtitle">{missionHeader.subtitle}</span>
                <h2 className="mission-title">{missionHeader.title}</h2>
            </div>

            {/* Mission Statement */}
            <div className="mission-statement-box">
                <div className="statement-content">
                    <h3>{missionStatement.title}</h3>
                    <p>{missionStatement.description}</p>
                </div>
            </div>

            {/* Core Values Grid */}
            <div className="values-grid">
                {values.map((value, index) => (
                    <div className="value-card" key={index}>
                        <div className="icon-wrapper">{value.icon}</div>
                        <h4>{value.title}</h4>
                        <p>{value.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AboutMission;
