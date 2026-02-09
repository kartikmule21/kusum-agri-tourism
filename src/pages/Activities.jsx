import React, { useEffect } from 'react';
import { Tractor, Fish, UtensilsCrossed, Gamepad2, Bed, Camera } from 'lucide-react';

const Activities = () => {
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

  const activities = [
    {
      icon: <Tractor className="w-12 h-12" />,
      title: "Farm Visit & Tours",
      image: "https://images.unsplash.com/photo-1719204603268-fb77d1bb59a4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxmYXJtJTIwYWN0aXZpdGllc3xlbnwwfHx8fDE3NzA1NzEzNjB8MA&ixlib=rb-4.1.0&q=85",
      description: "Explore our organic farm, learn about sustainable farming practices, and harvest fresh seasonal produce. Get hands-on experience with traditional farming tools and methods.",
      highlights: [
        "Guided farm tours with expert farmers",
        "Hands-on harvesting experience",
        "Learn organic farming techniques",
        "Feed farm animals",
        "Take home fresh produce"
      ]
    },
    {
      icon: <Fish className="w-12 h-12" />,
      title: "Boating & Fishing",
      image: "https://images.unsplash.com/photo-1752606302673-4fb78027919e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxydXJhbCUyMGJvYXRpbmd8ZW58MHx8fHwxNzcwNTcxMzUwfDA&ixlib=rb-4.1.0&q=85",
      description: "Enjoy peaceful boat rides on our serene village pond surrounded by lush greenery. Perfect for relaxation and connecting with nature.",
      highlights: [
        "Paddle boats and row boats available",
        "Scenic pond surrounded by nature",
        "Bird watching opportunities",
        "Safe for all age groups",
        "Life jackets provided"
      ]
    },
    {
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: "Traditional Food Experience",
      image: "https://images.unsplash.com/photo-1749359669134-289058a33c63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMEluZGlhbiUyMHZpbGxhZ2UlMjBmb29kfGVufDB8fHx8MTc3MDU3MTM0Mnww&ixlib=rb-4.1.0&q=85",
      description: "Savor authentic Dal Bati and other traditional Indian dishes cooked in clay pots over open fire. Learn traditional cooking methods from village experts.",
      highlights: [
        "Authentic Dal Bati Churma",
        "Traditional clay pot cooking",
        "Fresh farm-to-table ingredients",
        "Cooking demonstrations",
        "Vegetarian village cuisine"
      ]
    },
    {
      icon: <Gamepad2 className="w-12 h-12" />,
      title: "Traditional Games Zone",
      image: "https://images.unsplash.com/photo-1609804230194-2cf68550ef10?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzN8MHwxfHNlYXJjaHwzfHxjaGlsZHJlbiUyMHJ1cmFsfGVufDB8fHx8MTc3MDU3MTM3NHww&ixlib=rb-4.1.0&q=85",
      description: "Experience traditional Indian village games and outdoor activities. Perfect for children and adults alike to enjoy together.",
      highlights: [
        "Traditional rope games",
        "Bullock cart rides",
        "Village sports and activities",
        "Children's play area",
        "Group team building games"
      ]
    },
    {
      icon: <Bed className="w-12 h-12" />,
      title: "Farm Stay Accommodation",
      image: "https://images.unsplash.com/photo-1476554123255-b0ff6b30dcd8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzF8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBmYXJtfGVufDB8fHx8MTc3MDU3MTM2OHww&ixlib=rb-4.1.0&q=85",
      description: "Stay overnight in comfortable rural accommodations and wake up to the sounds of nature. Experience true village life.",
      highlights: [
        "Clean and comfortable rooms",
        "Modern amenities with rustic charm",
        "Evening bonfire sessions",
        "Early morning farm walks",
        "Authentic village breakfast"
      ]
    },
    {
      icon: <Camera className="w-12 h-12" />,
      title: "Photography & Nature Walks",
      image: "https://images.unsplash.com/photo-1451440063999-77a8b2960d2b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85",
      description: "Capture beautiful moments in scenic rural landscapes. Perfect backdrop for family photos and professional shoots.",
      highlights: [
        "Scenic photography locations",
        "Golden hour farm views",
        "Professional photoshoot packages",
        "Guided nature walks",
        "Bird watching trails"
      ]
    }
  ];

  return (
    <div className="activities-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title animated">Our Activities</h1>
          <p className="page-hero-subtitle animated delay-200ms">
            Endless fun and authentic experiences for the whole family
          </p>
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-detail-section">
        <div className="container">
          {activities.map((activity, index) => (
            <div 
              key={index} 
              className={`activity-detail-card animated ${index % 2 === 1 ? 'reverse' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="activity-detail-image">
                <img src={activity.image} alt={activity.title} />
              </div>
              <div className="activity-detail-content">
                <div className="activity-detail-icon">{activity.icon}</div>
                <h2 className="activity-detail-title">{activity.title}</h2>
                <p className="activity-detail-description">{activity.description}</p>
                <div className="activity-highlights">
                  <h4 className="highlights-title">Highlights:</h4>
                  <ul className="highlights-list">
                    {activity.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="activities-cta-section">
        <div className="container">
          <div className="activities-cta-content animated">
            <h2 className="cta-title">Ready to Experience All These Activities?</h2>
            <p className="cta-subtitle">Book a package and enjoy unlimited fun at Kusum Agri Tourism</p>
            <div className="cta-buttons">
              <a href="tel:+919876543210" className="btn-cta">
                Call to Book Now
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Activities;
