import React, { useEffect } from 'react';
import { Check, Phone, MessageCircle } from 'lucide-react';

const Packages = () => {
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

  const packages = [
    {
      name: "Day Visit Package",
      price: "₹500",
      priceUnit: "per person",
      description: "Perfect for a quick escape from city life",
      features: [
        "Farm tour and activities",
        "Traditional lunch (Dal Bati)",
        "Boating experience",
        "Traditional games access",
        "Fresh farm produce to take home",
        "Guided nature walk"
      ],
      popular: false,
      timing: "10:00 AM - 6:00 PM"
    },
    {
      name: "Night Stay Package",
      price: "₹1,500",
      priceUnit: "per person",
      description: "Complete farm experience with overnight stay",
      features: [
        "All Day Visit Package inclusions",
        "Comfortable accommodation",
        "Dinner and breakfast included",
        "Evening bonfire session",
        "Early morning farm walk",
        "Sunrise photography opportunity",
        "Village cultural program"
      ],
      popular: true,
      timing: "Check-in 2:00 PM - Check-out 11:00 AM"
    },
    {
      name: "Family & Group Package",
      price: "₹12,000",
      priceUnit: "for 10 people",
      description: "Best value for families and groups",
      features: [
        "All activities included",
        "Customizable itinerary",
        "Dedicated group coordinator",
        "Special traditional food menu",
        "Bullock cart rides",
        "Group games and competitions",
        "Photography session",
        "Flexible timing"
      ],
      popular: false,
      timing: "Flexible timing available"
    }
  ];

  return (
    <div className="packages-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title animated">Our Packages</h1>
          <p className="page-hero-subtitle animated delay-200ms">
            Choose the perfect package for your farm adventure
          </p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section">
        <div className="container">
          <div className="packages-intro animated">
            <h2 className="section-title">Affordable Packages for Everyone</h2>
            <p className="section-subtitle">
              All packages include farm tours, traditional food, and unforgettable experiences
            </p>
          </div>

          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <div 
                key={index} 
                className={`package-card animated ${pkg.popular ? 'popular' : ''}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {pkg.popular && (
                  <div className="popular-badge">Most Popular</div>
                )}
                <div className="package-header">
                  <h3 className="package-name">{pkg.name}</h3>
                  <div className="package-price">
                    <span className="price-amount">{pkg.price}</span>
                    <span className="price-unit">{pkg.priceUnit}</span>
                  </div>
                  <p className="package-description">{pkg.description}</p>
                  <p className="package-timing">{pkg.timing}</p>
                </div>

                <div className="package-features">
                  <ul className="features-list">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="feature-item">
                        <Check className="w-5 h-5 feature-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-footer">
                  <a href="tel:+919876543210" className={pkg.popular ? "btn-cta" : "btn-primary"}>
                    <Phone className="w-5 h-5" />
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="packages-info animated">
            <div className="info-card">
              <h3 className="info-title">Special Offers</h3>
              <ul className="info-list">
                <li>Children below 5 years: Free entry</li>
                <li>School groups: 20% discount on groups of 20+</li>
                <li>Weekday visits: 10% off (Monday to Thursday)</li>
                <li>Senior citizens: 15% discount</li>
              </ul>
            </div>
            <div className="info-card">
              <h3 className="info-title">What to Bring</h3>
              <ul className="info-list">
                <li>Comfortable clothing and walking shoes</li>
                <li>Sunscreen and hat for sun protection</li>
                <li>Camera for capturing memories</li>
                <li>Water bottle (refills available)</li>
              </ul>
            </div>
            <div className="info-card">
              <h3 className="info-title">Cancellation Policy</h3>
              <ul className="info-list">
                <li>Free cancellation up to 48 hours before visit</li>
                <li>50% refund for cancellations within 24-48 hours</li>
                <li>Weather-related cancellations: Full refund</li>
                <li>Rescheduling available subject to availability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="packages-cta-section">
        <div className="container">
          <div className="packages-cta-content animated">
            <h2 className="cta-title">Have Questions About Our Packages?</h2>
            <p className="cta-subtitle">Contact us for custom packages and group bookings</p>
            <div className="cta-buttons">
              <a href="tel:+919876543210" className="btn-cta">
                <Phone className="w-5 h-5" />
                Call Us
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
