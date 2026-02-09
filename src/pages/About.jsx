import React, { useEffect } from 'react';
import { Sprout, Heart, Users, Award } from 'lucide-react';

const About = () => {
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

  const values = [
    {
      icon: <Sprout className="w-10 h-10" />,
      title: "Sustainable Farming",
      description: "We practice organic and eco-friendly farming methods to preserve nature for future generations"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Authentic Experiences",
      description: "Genuine rural lifestyle experiences with traditional cooking and village activities"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Community Focus",
      description: "Supporting local farmers and preserving traditional knowledge and cultural heritage"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Quality Service",
      description: "Comfortable accommodations and excellent hospitality ensuring memorable stays"
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title animated">About Kusum Agri Tourism</h1>
          <p className="page-hero-subtitle animated delay-200ms">
            Connecting Urban Families with Rural Traditions
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-image animated">
              <img 
                src="https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85" 
                alt="Farm landscape" 
              />
            </div>
            <div className="story-content animated delay-200ms">
              <h2 className="section-title">Our Story</h2>
              <p className="story-text">
                Kusum Agri Tourism was born from a passion to share the beauty and simplicity of rural life with urban families. Nestled in the heart of India's countryside, our farm has been a labor of love for generations.
              </p>
              <p className="story-text">
                We noticed that children growing up in cities rarely experienced the joy of rural life - the smell of fresh earth, the taste of food cooked over open fire, or the simple pleasure of feeding farm animals. This inspired us to open our doors and create a space where families can reconnect with nature and traditional ways of living.
              </p>
              <p className="story-text">
                Today, Kusum Agri Tourism welcomes visitors from across the country, offering them a chance to slow down, breathe fresh air, and create lasting memories in the peaceful embrace of nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card animated">
              <h3 className="vm-title">Our Vision</h3>
              <p className="vm-text">
                To be India's premier agri-tourism destination, inspiring people to appreciate sustainable farming, preserve traditional knowledge, and embrace the simple joys of rural life.
              </p>
            </div>
            <div className="vm-card animated delay-200ms">
              <h3 className="vm-title">Our Mission</h3>
              <p className="vm-text">
                To provide authentic, educational, and enjoyable farm experiences that connect urban families with rural traditions, promote sustainable agriculture, and support local communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title animated">Our Core Values</h2>
          <p className="section-subtitle animated">What guides us in everything we do</p>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card animated" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid animated">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Happy Families</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Activities</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Acres of Farmland</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Organic Produce</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
