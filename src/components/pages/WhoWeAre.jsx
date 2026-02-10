import React from 'react';

const WhoWeAre = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="intro-section">
          {data.sections.map((section, index) => (
            <div
              key={index}
              className={`intro-block ${section.wide ? 'intro-block-wide' : ''} animate-fade-in-up delay-${(index + 1) * 100}`}
              style={{ borderLeftColor: section.color }}
            >
              <div className="intro-label" style={{ color: section.color }}>
                {section.label}
              </div>
              <h2 className="intro-title">{section.title}</h2>
              <p className="intro-text">{section.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">01</div>
    </div>
  );
};

export default WhoWeAre;
