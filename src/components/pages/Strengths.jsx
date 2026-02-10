import React from 'react';

const Strengths = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="strengths-grid">
          {data.items.map((item, index) => (
            <div
              key={index}
              className={`strength-card animate-scale-in-card delay-${(index + 1) * 100} transition-transform`}
            >
              <div className="strength-icon-box">{item.icon}</div>
              <h3 className="strength-title">{item.title}</h3>
              <p className="strength-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">08</div>
    </div>
  );
};

export default Strengths;
