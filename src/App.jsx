import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import { Calendar, Heart, Award, Sparkles, MapPin, Phone, Mail } from 'lucide-react';

function App() {
  return (
    <>
      {/* Sticky Top Luxury Header */}
      <Navbar />

      {/* Main Luxury Hero Section */}
      <HeroSection />

      {/* Luxury Teaser Content (Below the Fold) */}
      <main className="content">
        
        {/* Experience Showcase */}
        <section id="experience" className="section experience-sec">
          <div className="section__container">
            <div className="section__header">
              <span className="section__kicker">The Salem Standard</span>
              <h2 className="section__title">Unrivaled Grandeur</h2>
              <div className="section__separator"></div>
            </div>
            
            <div className="experience__grid">
              <div className="experience__card">
                <div className="experience__card-icon">
                  <Sparkles size={28} />
                </div>
                <h3 className="experience__card-title">Bespoke Design</h3>
                <p className="experience__card-text">
                  Every event is curated from blank canvas to final flourish, reflecting your distinct taste and standard of living.
                </p>
              </div>

              <div className="experience__card">
                <div className="experience__card-icon">
                  <Heart size={28} />
                </div>
                <h3 className="experience__card-title">Seamless Coordination</h3>
                <p className="experience__card-text">
                  Our white-glove planning executes every detail of your proposals, weddings, or celebrations with flawless precision.
                </p>
              </div>

              <div className="experience__card">
                <div className="experience__card-icon">
                  <Award size={28} />
                </div>
                <h3 className="experience__card-title">Exclusive Venues</h3>
                <p className="experience__card-text">
                  Gain access to the world’s most prestigious ballrooms, private estates, and historic halls for your events.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Showcase */}
        <section id="services" className="section services-sec">
          <div className="section__container">
            <div className="section__header">
              <span className="section__kicker">Our Offerings</span>
              <h2 className="section__title">Occasions Crafted</h2>
              <div className="section__separator"></div>
            </div>

            <div className="services__grid">
              <div className="services__item">
                <div className="services__item-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80" alt="Weddings" className="services__item-img" />
                </div>
                <div className="services__item-info">
                  <h3 className="services__item-title">Weddings & Proposals</h3>
                  <p className="services__item-desc">Exquisite details, romance, and majestic scale for your milestone love stories.</p>
                </div>
              </div>

              <div className="services__item">
                <div className="services__item-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80" alt="Corporate" className="services__item-img" />
                </div>
                <div className="services__item-info">
                  <h3 className="services__item-title">Corporate Events</h3>
                  <p className="services__item-desc">High-profile gala dinners, board summits, brand launches, and executive gatherings.</p>
                </div>
              </div>

              <div className="services__item">
                <div className="services__item-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=600&q=80" alt="Burials" className="services__item-img" />
                </div>
                <div className="services__item-info">
                  <h3 className="services__item-title">Burials & Memorials</h3>
                  <p className="services__item-desc">A highly respectful, sophisticated, and grand ceremony to honor lives of distinction.</p>
                </div>
              </div>

              <div className="services__item">
                <div className="services__item-img-wrapper">
                  <img src="https://images.unsplash.com/photo-1496024840928-4c417adf211d?auto=format&fit=crop&w=600&q=80" alt="Parties" className="services__item-img" />
                </div>
                <div className="services__item-info">
                  <h3 className="services__item-title">Parties & Celebrations</h3>
                  <p className="services__item-desc">Vibrant anniversaries, private birthdays, and high-society social gatherings.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer info / Contact section */}
        <section id="contact" className="section contact-sec">
          <div className="section__container">
            <div className="contact__grid">
              <div className="contact__brand">
                <h2 className="contact__logo">SALEM ROYALE</h2>
                <p className="contact__desc">
                  We translate your wildest dreams into unforgettable, physical realities. Let’s create something grand together.
                </p>
              </div>
              <div className="contact__details">
                <div className="contact__item">
                  <MapPin size={18} className="contact__icon" />
                  <span>100 Royale Blvd, Suite A, London & NY</span>
                </div>
                <div className="contact__item">
                  <Phone size={18} className="contact__icon" />
                  <span>+1 (800) ROYALE-S</span>
                </div>
                <div className="contact__item">
                  <Mail size={18} className="contact__icon" />
                  <span>concierge@salemroyale.com</span>
                </div>
              </div>
            </div>
            <div className="contact__footer">
              <p>&copy; {new Date().getFullYear()} Salem Royale Luxury Events. All rights reserved.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
