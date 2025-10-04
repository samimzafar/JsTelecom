import React from 'react';
import ContactTop from '../components/contactComponents/contactTopSection/ContactTopSection';
import ContactFormSection from '../components/contactComponents/contactFormSection/ContactFormSection';

const ContactPage: React.FC = () => {
  return (
    <>
      <ContactTop />
      <ContactFormSection />
    </>
  );
};

export default ContactPage;
