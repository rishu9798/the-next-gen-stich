import React from 'react';

const ProductPage = ({ data, pageNumber }) => {
  return (
    <div className="page content-page">
      <div className="page-header-bar"></div>
      <div className="page-content">
        <h1 className="page-title animate-slide-in-left">{data.title}</h1>
        
        <div className={`product-hero ${data.theme} animate-fade-in-up delay-200`}>
          <div className="product-category">{data.category}</div>
          <h2 className="product-title">{data.heading}</h2>
          
          <div className="product-features-grid">
            {data.features.map((feature, index) => (
              <div
                key={index}
                className={`feature-badge animate-slide-in-left delay-${300 + index * 100}`}
              >
                <div className="feature-dot"></div>
                <p className="feature-text">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="page-number-badge animate-scale-in delay-300">{String(pageNumber).padStart(2, '0')}</div>
    </div>
  );
};

export default ProductPage;
