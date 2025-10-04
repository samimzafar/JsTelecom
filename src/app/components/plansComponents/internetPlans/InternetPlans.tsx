"use client";
import React from "react";
import "./internetPlans.css";
import { useRouter } from "next/navigation";

interface InternetPlan {
  speed: string;
  price: string;
}

const InternetPlans: React.FC = () => {
  const router = useRouter();
  const plans: InternetPlan[] = [
    { speed: "6", price: "1.8K" },
    { speed: "9", price: "2.5K" },
    { speed: "12", price: "3K" },
    { speed: "15", price: "3.5K" },
    { speed: "18", price: "4K" },
    { speed: "24", price: "4.5K" },
    { speed: "30", price: "5.5K" },
    { speed: "50", price: "8.5K" },
    { speed: "90", price: "15K" },
  ];
  const handleClick = (): void => {
    router.push("/contact");
  };

  return (
    <div className="internet-plans">
      <div className="internet-plans-content-container">
        <div className="plans-container">
          {plans.map((plan: InternetPlan, index: number) => (
            <div className="plan-card" key={index}>
              <div className="price-badge">{plan.price} Rs</div>
              <div className="plan-content">
                <h3>{plan.speed} MB</h3>
                <p>Price Starts From</p>
                <button className="buy-now-btn" onClick={handleClick}>
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InternetPlans;
