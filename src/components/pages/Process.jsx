import React from 'react';

const Process = ({ data }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        <p className="page-subtitle animate-fade-in delay-200">{data.subtitle}</p>
        
        <div className="process-grid">
          {data.steps.map((step, index) => (
            <div
              key={index}
              className={`process-card animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <div className="process-number">{step.number}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">09</div>
    </div>
  );
};

export default Process;
