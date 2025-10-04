"use client";
import { FaPhone } from "react-icons/fa";
import "./callButton.css";

const CallButton = () => {
    const handleClick = () => {
        window.open("tel:+923165000059");
    };

    return (
        <div
            className="call-button-container"
            onClick={handleClick}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
            <FaPhone size={30} color="#fff" />
        </div>
    );
};

export default CallButton;
