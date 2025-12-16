// src/components/MotionGraphics/MotionGraphics.js
import React from 'react';
import './MotionGraphics.css';

const MotionGraphics = () => {
  const videos = [
    {
      id: 1,
      thumbnail: '/images/motion-graphics/thumb1.jpg',
      title: "Cybersecurity Awareness",
      url: "#"
    },
    {
      id: 2,
      thumbnail: '/images/motion-graphics/thumb2.jpg',
      title: "Digital Ethiopia",
      url: "#"
    },
    {
      id: 3,
      thumbnail: '/images/motion-graphics/thumb3.jpg',
      title: "Data Protection",
      url: "#"
    },
    {
      id: 4,
      thumbnail: '/images/motion-graphics/thumb4.jpg',
      title: "Network Security",
      url: "#"
    },
    {
      id: 5,
      thumbnail: '/images/motion-graphics/thumb5.jpg',
      title: "ICT Infrastructure",
      url: "#"
    }
  ];

  return (
    <section className="motion-graphics-section">
      <div className="container">
        <h2 className="section-title">Motion Graphics</h2>
        <div className="videos-grid">
          {videos.map((video) => (
            <a key={video.id} href={video.url} className="video-card">
              <div className="thumbnail-container">
                <img
                  src={process.env.PUBLIC_URL + video.thumbnail}
                  alt={video.title}
                  className="video-thumbnail"
                />
                <div className="play-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" fill="white"/>
                  </svg>
                </div>
              </div>
              <h3>{video.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotionGraphics;