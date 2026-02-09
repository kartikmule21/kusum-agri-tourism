import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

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

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85",
      title: "Golden Farm Fields",
      category: "Landscapes"
    },
    {
      url: "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85",
      title: "Sunset at the Farm",
      category: "Landscapes"
    },
    {
      url: "https://images.unsplash.com/photo-1451440063999-77a8b2960d2b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxmYXJtJTIwbGFuZHNjYXBlfGVufDB8fHx8MTc3MDU3MTMxN3ww&ixlib=rb-4.1.0&q=85",
      title: "Village Pathway",
      category: "Landscapes"
    },
    {
      url: "https://images.unsplash.com/photo-1749359669134-289058a33c63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMEluZGlhbiUyMHZpbGxhZ2UlMjBmb29kfGVufDB8fHx8MTc3MDU3MTM0Mnww&ixlib=rb-4.1.0&q=85",
      title: "Traditional Cooking",
      category: "Food & Culture"
    },
    {
      url: "https://images.unsplash.com/photo-1596450513856-250e5f5c46cc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHx0cmFkaXRpb25hbCUyMEluZGlhbiUyMHZpbGxhZ2UlMjBmb29kfGVufDB8fHx8MTc3MDU3MTM0Mnww&ixlib=rb-4.1.0&q=85",
      title: "Cooking Pooris",
      category: "Food & Culture"
    },
    {
      url: "https://images.unsplash.com/photo-1719204603268-fb77d1bb59a4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxmYXJtJTIwYWN0aXZpdGllc3xlbnwwfHx8fDE3NzA1NzEzNjB8MA&ixlib=rb-4.1.0&q=85",
      title: "Fresh Harvest",
      category: "Farm Activities"
    },
    {
      url: "https://images.unsplash.com/photo-1719204604031-92a6b95f8990?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwyfHxmYXJtJTIwYWN0aXZpdGllc3xlbnwwfHx8fDE3NzA1NzEzNjB8MA&ixlib=rb-4.1.0&q=85",
      title: "Berry Picking",
      category: "Farm Activities"
    },
    {
      url: "https://images.unsplash.com/photo-1752606302673-4fb78027919e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxydXJhbCUyMGJvYXRpbmd8ZW58MHx8fHwxNzcwNTcxMzUwfDA&ixlib=rb-4.1.0&q=85",
      title: "Peaceful Boating",
      category: "Activities"
    },
    {
      url: "https://images.unsplash.com/photo-1476554123255-b0ff6b30dcd8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzF8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBmYXJtfGVufDB8fHx8MTc3MDU3MTM2OHww&ixlib=rb-4.1.0&q=85",
      title: "Family Farm Visit",
      category: "Visitors"
    },
    {
      url: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzF8MHwxfHNlYXJjaHwzfHxmYW1pbHklMjBmYXJtfGVufDB8fHx8MTc3MDU3MTM2OHww&ixlib=rb-4.1.0&q=85",
      title: "Happy Families",
      category: "Visitors"
    },
    {
      url: "https://images.unsplash.com/photo-1609804230194-2cf68550ef10?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzN8MHwxfHNlYXJjaHwzfHxjaGlsZHJlbiUyMHJ1cmFsfGVufDB8fHx8MTc3MDU3MTM3NHww&ixlib=rb-4.1.0&q=85",
      title: "Children Playing",
      category: "Activities"
    },
    {
      url: "https://images.unsplash.com/photo-1764738130341-36d166654805?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0MzM4NzN8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHJ1cmFsfGVufDB8fHx8MTc3MDU3MTM3NHww&ixlib=rb-4.1.0&q=85",
      title: "Village Life",
      category: "Culture"
    }
  ];

  const categories = ["All", ...new Set(galleryImages.map(img => img.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title animated">Photo Gallery</h1>
          <p className="page-hero-subtitle animated delay-200ms">
            Glimpses of life at Kusum Agri Tourism
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          {/* Category Filter */}
          <div className="gallery-filters animated">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid">
            {filteredImages.map((image, index) => (
              <div 
                key={index} 
                className="gallery-item animated"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => openLightbox(image)}
              >
                <img src={image.url} alt={image.title} />
                <div className="gallery-overlay">
                  <h3 className="gallery-title">{image.title}</h3>
                  <p className="gallery-category">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <X className="w-8 h-8" />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
