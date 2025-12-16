// src/components/BonusContent/BonusContent.js
import React from 'react';
import './BonusContent.css';

const BonusContent = () => {
  const contentItems = [
    {
      id: 1,
      image: '/images/bonus/content1.jpg',
      title: "Cybersecurity Awareness"
    },
    {
      id: 2,
      image: '/images/bonus/content2.jpg',
      title: "Digital Transformation"
    },
    {
      id: 3,
      image: '/images/bonus/content3.jpg',
      title: "Capacity Building"
    },
    {
      id: 4,
      image: '/images/bonus/content4.jpg',
      title: "ICT Infrastructure"
    },
    {
      id: 5,
      image: '/images/bonus/content5.jpg',
      title: "Innovation & Research"
    }
  ];

  return (
    <section className="bonus-content-section">
      <div className="container">
        <h2 className="section-title">Bonus Content</h2>
        <div className="content-grid">
          {contentItems.map((item) => (
            <div key={item.id} className="content-card">
              <div className="image-wrapper">
                <img
                  src={process.env.PUBLIC_URL + item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = process.env.PUBLIC_URL + '/images/bonus/placeholder.jpg';
                  }}
                />
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BonusContent;