import React, { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fadeIn');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animated').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you shortly.",
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 98765 43210", "+91 98765 43211"],
      link: "tel:+919876543210"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@kusumagritourism.com", "bookings@kusumagritourism.com"],
      link: "mailto:info@kusumagritourism.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["Village Kusum, Taluka Placeholder", "District Placeholder, State - 123456"],
      link: null
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Visiting Hours",
      details: ["Monday - Sunday: 9:00 AM - 6:00 PM", "Prior booking recommended"],
      link: null
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title animated">Contact Us</h1>
          <p className="page-hero-subtitle animated delay-200ms">
            Get in touch to plan your perfect farm visit
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info animated">
              <h2 className="contact-info-title">Get In Touch</h2>
              <p className="contact-info-text">
                Have questions about our packages or want to plan a custom visit? 
                We're here to help make your farm experience perfect!
              </p>

              <div className="contact-cards">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-card">
                    <div className="contact-icon">{info.icon}</div>
                    <div className="contact-details">
                      <h3 className="contact-card-title">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="contact-detail">
                          {info.link && idx === 0 ? (
                            <a href={info.link}>{detail}</a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-cta">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
                <a href="tel:+919876543210" className="btn-secondary">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>

              {/* Social Links */}
              <div className="social-links">
                <h3 className="social-title">Follow Us</h3>
                <div className="social-icons">
                  <a href="https://instagram.com/kusumagritourism" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://facebook.com/kusumagritourism" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper animated delay-200ms">
              <div className="contact-form-card">
                <h2 className="form-title">Send Us a Message</h2>
                <p className="form-subtitle">Fill out the form and we'll respond within 24 hours</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-textarea"
                      placeholder="Tell us about your visit plans..."
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-cta form-submit">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title animated">Find Us Here</h2>
          <div className="map-wrapper animated delay-200ms">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.121168160259!2d73.85674631489653!3d18.52043098741394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c07f6d7f3e83%3A0x1c8f8f1f8f8f8f8f!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '24px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kusum Agri Tourism Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
