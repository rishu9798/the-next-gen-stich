import React from 'react';

const CoreExpertise = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="expertise-grid">
          {data.items.map((item, index) => (
            <div
              key={index}
              className={`expertise-card animate-scale-in-card delay-${(index + 1) * 100} transition-transform`}
              style={{ '--hover-translate': '-10px' }}
            >
              <div className="expertise-num">{item.number}</div>
              <div className="expertise-icon">{item.icon}</div>
              <h3 className="expertise-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">02</div>
    </div>
  );
};

export default CoreExpertise;
