import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      {/* Background with Ken Burns zoom effect */}
      <div className="hero__background">
        <div className="hero__image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=85" 
            alt="Luxury Ballroom Decor" 
            className="hero__image"
          />
        </div>
        <div className="hero__overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="hero__container">
        <div className="hero__content">
          {/* Elegant Luxury Kicker */}
          <div className="hero__kicker animate-fade-in-up">
            <Sparkles size={16} className="hero__kicker-icon" />
            <span className="hero__kicker-text">Bespoke Event Creators</span>
            <Sparkles size={16} className="hero__kicker-icon" />
          </div>

          {/* Grand Brand Name */}
          <h1 className="hero__title animate-fade-in-up delay-1">
            <span className="hero__title-first">Salem</span>
            <span className="hero__title-second">Royale</span>
          </h1>

          {/* Luxury Crest/Separator */}
          <div className="hero__crest animate-fade-in-up delay-2">
            <div className="hero__crest-line"></div>
            <div className="hero__crest-symbol">♦</div>
            <div className="hero__crest-line"></div>
          </div>

          {/* Tagline */}
          <p className="hero__tagline animate-fade-in-up delay-3">
            Crafting unforgettable moments with{' '}
            <span className="hero__highlight">elegance</span> and{' '}
            <span className="hero__highlight">grandeur</span> — from{' '}
            <span className="hero__tagline-items">weddings and proposals</span> to{' '}
            <span className="hero__tagline-items">burials, corporate events, parties, and beyond.</span>
          </p>

          {/* Call To Action Button */}
          <div className="hero__actions animate-fade-in-up delay-4">
            <a href="#plan" className="hero__cta-btn-main">
              <span className="hero__cta-btn-bg"></span>
              <span className="hero__cta-btn-text">Plan Your Royale Experience</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="hero__scroll-indicator animate-fade-in delay-5">
        <a href="#about" className="hero__scroll-link" aria-label="Scroll Down">
          <span className="hero__scroll-mouse">
            <span className="hero__scroll-wheel"></span>
          </span>
          <span className="hero__scroll-text">Discover More</span>
        </a>
      </div>
    </section>
  );
}
