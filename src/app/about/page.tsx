import React from "react";
import AboutHeroSection from "../components/aboutComponents/aboutheroSection/AboutHeroSection";
import AboutMission from "../components/aboutComponents/aboutMission/AboutMission";
import AboutServices from "../components/aboutComponents/aboutServices/AboutServices";
import AboutTeam from "../components/aboutComponents/aboutTeam/AboutTeam";

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <AboutHeroSection />
      <AboutMission />
      <AboutTeam/>
      <AboutServices />
    </div>
  );
};

export default AboutPage;
