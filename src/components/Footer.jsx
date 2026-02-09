import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="logo-icon">🌾</span>
              Kusum Agri Tourism
            </h3>
            <p className="footer-description">
              Experience authentic rural life, traditional food, and peaceful farm stays. 
              Creating memorable family experiences in nature.
            </p>
            <div className="footer-social">
              <a href="https://instagram.com/kusumagritourism" target="_blank" rel="noopener noreferrer" className="social-link">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/kusumagritourism" target="_blank" rel="noopener noreferrer" className="social-link">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/activities">Activities</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Popular Activities */}
          <div className="footer-section">
            <h3 className="footer-title">Popular Activities</h3>
            <ul className="footer-links">
              <li><Link to="/activities">Farm Tours</Link></li>
              <li><Link to="/activities">Traditional Cooking</Link></li>
              <li><Link to="/activities">Boating</Link></li>
              <li><Link to="/activities">Farm Stay</Link></li>
              <li><Link to="/activities">Photography</Link></li>
              <li><Link to="/activities">Village Games</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-contact">
              <li>
                <Phone className="w-5 h-5" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <Mail className="w-5 h-5" />
                <a href="mailto:info@kusumagritourism.com">info@kusumagritourism.com</a>
              </li>
              <li>
                <MapPin className="w-5 h-5" />
                <span>Village Kusum, District Placeholder, State - 123456</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Kusum Agri Tourism. All rights reserved.
          </p>
          <p className="footer-credits">
            Made with <Heart className="w-4 h-4 inline" fill="currentColor" /> for nature lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
