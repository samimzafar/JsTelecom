"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import "./navbar.css";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link href="/" passHref>
          <Image
            src="/jstelecomlogoblack.png"
            alt="Logo"
            className="logo"
            width={150}
            height={100}
          />
        </Link>
      </div>
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link href="/" onClick={toggleMenu}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/plans" onClick={toggleMenu}>
            Plans
          </Link>
        </li>
        <li>
          <Link href="/contact" onClick={toggleMenu}>
            Contact
          </Link>
        </li>
        <li>
          <Link href="/about" onClick={toggleMenu}>
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
