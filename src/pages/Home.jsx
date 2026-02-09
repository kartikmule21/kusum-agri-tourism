import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Leaf, Home as HomeIcon, Users, Camera } from 'lucide-react';

const Home = () => {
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

  const features = [
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "Traditional Food",
      description: "Experience authentic Dal Bati, traditional Indian dishes cooked in clay pots over open fire"
    },
    {
      icon: <HomeIcon className="w-12 h-12" />,
      title: "Farm Stay",
      description: "Comfortable accommodations amidst nature with modern amenities and village charm"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Family Activities",
      description: "Boating, farm tours, traditional games, and fun activities for all ages"
    },
    {
      icon: <Camera className="w-12 h-12" />,
      title: "Photography",
      description: "Capture beautiful moments in scenic rural landscapes and golden farm fields"
    }
  ];

  const activities = [
    {
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85",
      title: "Farm Visit",
      description: "Explore organic farming, harvest fresh produce, and learn traditional farming techniques"
    },
    {
      image: "https://images.unsplash.com/photo-1752606302673-4fb78027919e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxydXJhbCUyMGJvYXRpbmd8ZW58MHx8fHwxNzcwNTcxMzUwfDA&ixlib=rb-4.1.0&q=85",
      title: "Boating",
      description: "Enjoy peaceful boat rides in serene village ponds surrounded by nature"
    },
    {
      image: "https://images.unsplash.com/photo-1749359669134-289058a33c63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMEluZGlhbiUyMHZpbGxhZ2UlMjBmb29kfGVufDB8fHx8MTc3MDU3MTM0Mnww&ixlib=rb-4.1.0&q=85",
      title: "Traditional Cooking",
      description: "Learn and taste authentic village recipes cooked in traditional clay pots"
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Sharma",
      location: "Mumbai",
      text: "An amazing experience! The traditional food was delicious and the farm stay was so peaceful. Our kids loved the boating and farm activities.",
      rating: 5
    },
    {
      name: "Priya Patel",
      location: "Ahmedabad",
      text: "Perfect weekend getaway from city life. The hosts were wonderful and the rural atmosphere was so refreshing. Highly recommended!",
      rating: 5
    },
    {
      name: "Amit Kumar",
      location: "Pune",
      text: "Great place for family outings. The dal bati was outstanding and kids enjoyed feeding animals and playing traditional games.",
      rating: 5
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title animated">
            Experience Nature, Food & Village Life at Kusum Agri Tourism
          </h1>
          <p className="hero-subtitle animated delay-200ms">
            Escape to the countryside for authentic farm experiences, traditional food, and peaceful rural living
          </p>
          <div className="hero-buttons animated delay-500ms">
            <a href="tel:+919876543210" className="btn-primary">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <MessageCircle className="w-5 h-5" />
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title animated">Why Choose Kusum Agri Tourism?</h2>
          <p className="section-subtitle animated">Discover authentic rural experiences and create lasting memories</p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card animated" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Activities Section */}
      <section className="activities-section">
        <div className="container">
          <h2 className="section-title animated">Featured Activities</h2>
          <p className="section-subtitle animated">Experience the best of village life and nature</p>
          <div className="activities-grid">
            {activities.map((activity, index) => (
              <div key={index} className="activity-card animated" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="activity-image-wrapper">
                  <img src={activity.image} alt={activity.title} className="activity-image" />
                  <div className="activity-overlay"></div>
                </div>
                <div className="activity-content">
                  <h3 className="activity-title">{activity.title}</h3>
                  <p className="activity-description">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 animated">
            <Link to="/activities" className="btn-primary">
              View All Activities
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title animated">What Our Visitors Say</h2>
          <p className="section-subtitle animated">Real experiences from happy families</p>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card animated" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-location">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content animated">
            <h2 className="cta-title">Ready for Your Farm Adventure?</h2>
            <p className="cta-subtitle">Book your visit today and experience authentic rural life</p>
            <div className="cta-buttons">
              <Link to="/packages" className="btn-cta">
                View Packages
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
