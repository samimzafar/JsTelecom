"use client";
import React from 'react';
import './contactTop.css';
import { useRouter } from 'next/navigation';

const ContactTop: React.FC = () => {
  const router = useRouter();

  return (
    <div className="contact-top">
      <div className='contact-overlay'></div>
      <h1 className="contact-title">Contact Us</h1>
      
      <div className="breadcrumb">
        <span 
          className="breadcrumb-link home-link" 
          onClick={() => router.push('/')}
          style={{ cursor: 'pointer' }} // Optional: Add cursor style for better UX
        >
          Home
        </span>
        <span className="breadcrumb-separator"> - </span>
        <span className="breadcrumb-link contact-link">Contact</span>
      </div>
    </div>
  );
};

export default ContactTop;
