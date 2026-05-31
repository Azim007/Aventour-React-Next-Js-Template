'use client'
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
};

export default function MobileMenu({ handleMobileMenu }: MobileMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (key: number) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

  return (
    <>
      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop" onClick={handleMobileMenu} />
        <div className="close-btn" onClick={handleMobileMenu}>
          <span className="fas fa-times" />
        </div>
        <nav className="menu-box">
          <div className="nav-logo">
            <Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo Image" width={249} height={48} priority /></Link>
          </div>
          <div className="menu-outer">
            <ul className="navigation clearfix">

              {/* Home */}
              <li className={`dropdown ${activeDropdown === 1 ? "current" : ""}`}>
                <Link href="/#">Home</Link>
                <ul style={{ display: activeDropdown === 1 ? "block" : "none" }}>
                  <li><Link href="/" onClick={handleMobileMenu}>Home Page 01</Link></li>
                  <li><Link href="/index-2" onClick={handleMobileMenu}>Home Page 02</Link></li>
                  <li><Link href="/index-3" onClick={handleMobileMenu}>Home Page 03</Link></li>
                  <li><Link href="/index-4" onClick={handleMobileMenu}>Home Page 04</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 1 ? "open" : ""}`} onClick={() => toggleDropdown(1)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Destinations */}
              <li className={`dropdown ${activeDropdown === 2 ? "current" : ""}`}>
                <Link href="/#">Destinations</Link>
                <ul style={{ display: activeDropdown === 2 ? "block" : "none" }}>
                  <li><Link href="/destination-1" onClick={handleMobileMenu}>Discover the World</Link></li>
                  <li><Link href="/destination-2" onClick={handleMobileMenu}>Tour Categories</Link></li>
                  <li><Link href="/destination-3" onClick={handleMobileMenu}>Travel Styles</Link></li>
                  <li><Link href="/destination-4" onClick={handleMobileMenu}>Tripe Vibes</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 2 ? "open" : ""}`} onClick={() => toggleDropdown(2)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Trip Plans */}
              <li className={`dropdown ${activeDropdown === 3 ? "current" : ""}`}>
                <Link href="/#">Trip Plans</Link>
                <ul style={{ display: activeDropdown === 3 ? "block" : "none" }}>
                  <li><Link href="/tour" onClick={handleMobileMenu}>Popular Packages</Link></li>
                  <li><Link href="/tour-2" onClick={handleMobileMenu}>Traveler Favorites</Link></li>
                  <li><Link href="/tour-details" onClick={handleMobileMenu}>Single Tour</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 3 ? "open" : ""}`} onClick={() => toggleDropdown(3)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* About */}
              <li className={`dropdown ${activeDropdown === 4 ? "current" : ""}`}>
                <Link href="/#">About</Link>
                <ul style={{ display: activeDropdown === 4 ? "block" : "none" }}>
                  <li><Link href="/about" onClick={handleMobileMenu}>About Agency</Link></li>
                  <li><Link href="/team" onClick={handleMobileMenu}>Our Team</Link></li>
                  <li><Link href="/gallery" onClick={handleMobileMenu}>Gallery 01</Link></li>
                  <li><Link href="/gallery-2" onClick={handleMobileMenu}>Gallery 02</Link></li>
                  <li><Link href="/faq" onClick={handleMobileMenu}>Faq&apos;s</Link></li>
                  <li><Link href="/comingsoon" onClick={handleMobileMenu}>Coming Soon</Link></li>
                  <li><Link href="/error" onClick={handleMobileMenu}>Error Page</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 4 ? "open" : ""}`} onClick={() => toggleDropdown(4)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Blog */}
              <li className={`dropdown ${activeDropdown === 5 ? "current" : ""}`}>
                <Link href="/#">Blog</Link>
                <ul style={{ display: activeDropdown === 5 ? "block" : "none" }}>
                  <li><Link href="/blog" onClick={handleMobileMenu}>Grid View 01</Link></li>
                  <li><Link href="/blog-2" onClick={handleMobileMenu}>Grid View 02</Link></li>
                  <li><Link href="/blog-3" onClick={handleMobileMenu}>List View</Link></li>
                  <li><Link href="/blog-details" onClick={handleMobileMenu}>Single Post</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 5 ? "open" : ""}`} onClick={() => toggleDropdown(5)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>
              
              <li><Link href="/contact" onClick={handleMobileMenu}>Contact</Link></li>
            </ul>
          </div>

          <div className="contact-info">
              <h4>Contact Info</h4>
              <ul>
                  <li>Chicago 12, Melborne City, USA</li>
                  <li><Link href="tel:+8801682648101">+88 01682648101</Link></li>
                  <li><Link href="mailto:info@example.com">info@example.com</Link></li>
              </ul>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <ul className="clearfix">
              <li><Link href="/#"><span className="fab fa-twitter" /></Link></li>
              <li><Link href="/#"><span className="fab fa-facebook-square" /></Link></li>
              <li><Link href="/#"><span className="fab fa-pinterest-p" /></Link></li>
              <li><Link href="/#"><span className="fab fa-instagram" /></Link></li>
              <li><Link href="/#"><span className="fab fa-youtube" /></Link></li>
            </ul>
          </div>

        </nav>
      </div>

      {/* Overlay */}
      <div
        className="nav-overlay"
      />
    </>
  );
}
