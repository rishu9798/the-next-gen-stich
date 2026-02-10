import React from 'react';

const Industries = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="industries-grid">
          {data.items.map((item, index) => (
            <div
              key={index}
              className={`industry-card animate-fade-in-up delay-${(index + 1) * 100} transition-transform`}
              style={{ borderTopColor: item.color }}
            >
              <span className="industry-emoji">{item.emoji}</span>
              <h2 className="industry-name">{item.name}</h2>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">03</div>
    </div>
  );
};

export default Industries;
