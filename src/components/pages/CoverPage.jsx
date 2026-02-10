import React from 'react';

const CoverPage = ({ data }) => {
  return (
    <div className="page cover-page">
      <div className="cover-pattern"></div>
      <div className="cover-accent-top"></div>
      <div className="cover-accent-bottom"></div>
      <div className="brand-container animate-fade-in-up">
        <div className="brand-subtitle animate-fade-in delay-300">{data.subtitle}</div>
        <div className="brand-name">
          <span className="brand-name-line1 animate-slide-in-left delay-500">
            {data.name.split(' ').slice(0, 2).join(' ')}
          </span>
          <span className="brand-name-line2 animate-slide-in-right delay-700">
            {data.name.split(' ').slice(2).join(' ')}
          </span>
        </div>
        <div className="brand-tagline animate-fade-in delay-1000">{data.tagline}</div>
      </div>
    </div>
  );
};

export default CoverPage;
