import React from 'react';

const Quality = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="quality-grid">
          {data.items.map((item, index) => (
            <div
              key={index}
              className={`quality-card animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <h3 className="quality-title">{item.title}</h3>
              <p className="quality-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">10</div>
    </div>
  );
};

export default Quality;
