import React from 'react';
import './Navigation.css';

const Navigation = ({ currentPage, totalPages, onNext, onPrev, onGoToPage }) => {
  return (
    <div className="nav-controls">
      <button 
        className="nav-btn" 
        onClick={onPrev} 
        disabled={currentPage === 0}
        aria-label="Previous page"
      >
        ←
      </button>
      
      <div className="page-indicator">
        {Array.from({ length: totalPages }).map((_, index) => (
          <div
            key={index}
            className={`page-dot ${currentPage === index ? 'active' : ''}`}
            onClick={() => onGoToPage(index)}
            role="button"
            tabIndex={0}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>
      
      <button 
        className="nav-btn" 
        onClick={onNext} 
        disabled={currentPage === totalPages - 1}
        aria-label="Next page"
      >
        →
      </button>
    </div>
  );
};

export default Navigation;
