import React from "react";
import CompanyStats from "./components/homeComponents/companyStats/CompanyStats";
import Faq from "./components/homeComponents/faq/Faq";
import Features from "./components/homeComponents/features/Features";
import HomeSection from "./components/homeComponents/homeSection/HomeSection";

const Home: React.FC = () => {
  return (
    <>
      <HomeSection />
      <Features />
      <Faq />
      <CompanyStats />
    </>
  );
};

export default Home;
