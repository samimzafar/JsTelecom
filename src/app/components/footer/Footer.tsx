import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTwitter} from "react-icons/fa";
import "./footer.css";
import { IoLogoWhatsapp } from "react-icons/io";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Logo and Company Info */}
        <div className="footer-section company-info">
          <Image
            src="/jstelecomlogoblack.png"
            alt="JS Telecom Logo"
            width={200}
            height={100}
            className="footer-image"
          />
          <p>
            JS Telecom Provides Affordable Telecom Plans And Excellent Customer
            Service. Join Us To Stay Connected With The World.
          </p>
          {/* Social Media Icons */}
          <div className="social-links">
            <Link
              href="https://www.facebook.com/kpkexchange/"
              aria-label="Facebook"
              passHref
            >
              <FaFacebook size={24} />
            </Link>
            <Link
              href="https://wa.me/923165000059"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <IoLogoWhatsapp className="navbar-social-link" size={24} />
            </Link>
            <Link href="https://twitter.com" aria-label="Twitter" passHref>
              <FaTwitter size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>© 2024 JS Telecom. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
