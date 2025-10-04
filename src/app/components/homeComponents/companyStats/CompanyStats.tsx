import React from "react";
import "./companyStats.css";
import { FaWifi, FaUsers, FaHeadset, FaMapMarkerAlt } from "react-icons/fa";
import { IconType } from "react-icons";

interface Stat {
  icon: IconType;
  title: string;
  description: string;
}

const stats: Stat[] = [
  {
    icon: FaWifi,
    title: "1 Gbps+",
    description: "Internet Speed Available",
  },
  {
    icon: FaUsers,
    title: "800+",
    description: "Happy Customers",
  },
  {
    icon: FaHeadset,
    title: "24/7",
    description: "Customer Support",
  },
  {
    icon: FaMapMarkerAlt,
    title: "20+",
    description: "Areas Covered in Nowshera",
  },
];

const CompanyStats: React.FC = () => {
  return (
    <div className="company-stats">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <div className="stat-item" key={index}>
            <IconComponent className="icon" />
            <h3>{stat.title}</h3>
            <p>{stat.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default CompanyStats;
