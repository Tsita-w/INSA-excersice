import React from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
  const services = [
    {
      title: 'Cyber Security',
      description: 'Protecting Ethiopia from cyber threats and ensuring secure digital infrastructure.',
      icon: 'shield'
    },
    {
      title: 'Network Infrastructure',
      description: 'Designing and implementing robust network solutions for government institutions.',
      icon: 'network'
    },
    {
      title: 'Data Center Services',
      description: 'Secure and reliable data center solutions for critical government data.',
      icon: 'database'
    }
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <i className={`icon-${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#" className="read-more">Read More</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;