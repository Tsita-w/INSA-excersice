// src/components/HomeBanner/HomeBanner.js
import React, { useState, useEffect } from 'react';
import './HomeBanner.css';

const HomeBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Same four images used for both slider and news
  const bannerItems = [
    {
      id: 1,
      image: '/images/slider/insa-slide-1.jpg',
      title: "National Cybersecurity Strategy Launch",
      excerpt: "New framework to protect Ethiopia's digital infrastructure",
      date: "June 15, 2023",
      category: "ANNOUNCEMENT"
    },
    {
      id: 2,
      image: '/images/slider/insa-slide-2.jpg',
      title: "Critical Infrastructure Protection",
      excerpt: "Enhanced guidelines for essential services",
      date: "May 28, 2023",
      category: "POLICY"
    },
    {
      id: 3,
      image: '/images/slider/insa-slide-3.jpg',
      title: "Cybersecurity Awareness Month",
      excerpt: "Nationwide campaign to educate citizens",
      date: "April 10, 2023",
      category: "EVENT"
    },
    {
      id: 4,
      image: '/images/slider/insa-slide-4.jpg',
      title: "Regional Cyber Defense Collaboration",
      excerpt: "Joint initiatives with neighboring countries",
      date: "March 22, 2023",
      category: "NEWS"
    }
  ];

  // Auto-rotate slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [bannerItems.length]);

  return (
    <div className="insa-home-banner">
      {/* Main Slider */}
      <div className="main-slider-container">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {bannerItems.map((item) => (
            <div key={`slide-${item.id}`} className="slide">
              <img
                src={process.env.PUBLIC_URL + item.image}
                alt={item.title}
                className="slide-image"
              />
              <div className="slide-overlay">
                <div className="slide-content">
                  <span className="slide-category">{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.excerpt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="slider-nav">
          {bannerItems.map((_, index) => (
            <button
              key={`dot-${index}`}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* News Section with Same Images */}
      <div className="insa-news-container">
        <div className="news-header">
          <h3>Latest News</h3>
          <a href="#">View All</a>
        </div>

        <div className="news-grid">
          {bannerItems.map((item) => (
            <div key={`news-${item.id}`} className="news-card">
              <div className="news-image-wrapper">
                <img
                  src={process.env.PUBLIC_URL + item.image}
                  alt={item.title}
                  className="news-image"
                />
              </div>
              <div className="news-content">
                <span className="news-date">{item.date}</span>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;