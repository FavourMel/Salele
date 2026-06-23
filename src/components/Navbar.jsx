import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        {/* Brand Logo */}
        <a href="#" className="header__logo">
          SALEM ROYALE
        </a>

        {/* Desktop Navigation Links */}
        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><a href="#services" className="header__nav-link">Services</a></li>
            <li><a href="#portfolio" className="header__nav-link">Portfolio</a></li>
            <li><a href="#experience" className="header__nav-link">The Experience</a></li>
            <li><a href="#about" className="header__nav-link">About</a></li>
            <li><a href="#contact" className="header__nav-link">Contact</a></li>
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="header__cta">
          <a href="#inquire" className="header__cta-btn">
            Inquire Now
            <ArrowRight size={14} className="header__cta-icon" />
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="header__mobile-toggle" 
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-overlay ${isMobileMenuOpen ? 'mobile-overlay--open' : ''}`}>
        <nav className="mobile-overlay__nav">
          <ul className="mobile-overlay__list">
            <li>
              <a href="#services" onClick={toggleMobileMenu} className="mobile-overlay__link">
                Services
              </a>
            </li>
            <li>
              <a href="#portfolio" onClick={toggleMobileMenu} className="mobile-overlay__link">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#experience" onClick={toggleMobileMenu} className="mobile-overlay__link">
                The Experience
              </a>
            </li>
            <li>
              <a href="#about" onClick={toggleMobileMenu} className="mobile-overlay__link">
                About
              </a>
            </li>
            <li>
              <a href="#contact" onClick={toggleMobileMenu} className="mobile-overlay__link">
                Contact
              </a>
            </li>
            <li className="mobile-overlay__cta-item">
              <a href="#inquire" onClick={toggleMobileMenu} className="mobile-overlay__cta-btn">
                Inquire Now
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
