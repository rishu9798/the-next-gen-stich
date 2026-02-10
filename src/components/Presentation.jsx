import React, { useState, useEffect } from 'react';
import { presentationData } from '../data/content';
import Navigation from './Navigation';
import CoverPage from './pages/CoverPage';
import WhoWeAre from './pages/WhoWeAre';
import CoreExpertise from './pages/CoreExpertise';
import Industries from './pages/Industries';
import ProductPage from './pages/ProductPage';
import Strengths from './pages/Strengths';
import Process from './pages/Process';
import Quality from './pages/Quality';
import Contact from './pages/Contact';

const Presentation = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const totalPages = 11;

  const nextPage = () => {
    if (currentPage < totalPages - 1 && !isAnimating) {
      setIsAnimating(true);
      setCurrentPage(currentPage + 1);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isAnimating) {
      setIsAnimating(true);
      setCurrentPage(currentPage - 1);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const goToPage = (page) => {
    if (page !== currentPage && !isAnimating) {
      setIsAnimating(true);
      setCurrentPage(page);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isAnimating]);

  const renderPage = (pageIndex) => {
    const getTransform = () => {
      if (pageIndex === currentPage) return 'translateX(0)';
      return pageIndex < currentPage ? 'translateX(-100%)' : 'translateX(100%)';
    };

    const getOpacity = () => (pageIndex === currentPage ? 1 : 0);

    const style = {
      transform: getTransform(),
      opacity: getOpacity()
    };

    let content;
    switch (pageIndex) {
      case 0:
        content = <CoverPage data={presentationData.brand} />;
        break;
      case 1:
        content = <WhoWeAre data={presentationData.whoWeAre} />;
        break;
      case 2:
        content = <CoreExpertise data={presentationData.expertise} />;
        break;
      case 3:
        content = <Industries data={presentationData.industries} />;
        break;
      case 4:
        content = <ProductPage data={presentationData.products.corporate} pageNumber={4} />;
        break;
      case 5:
        content = <ProductPage data={presentationData.products.healthcare} pageNumber={5} />;
        break;
      case 6:
        content = <ProductPage data={presentationData.products.hospitality} pageNumber={6} />;
        break;
      case 7:
        content = <ProductPage data={presentationData.products.education} pageNumber={7} />;
        break;
      case 8:
        content = <Strengths data={presentationData.strengths} />;
        break;
      case 9:
        content = <Process data={presentationData.process} />;
        break;
      case 10:
        content = <Quality data={presentationData.quality} />;
        break;
      default:
        content = <Contact data={presentationData.contact} />;
    }

    return (
      <div key={pageIndex} className="page-wrapper" style={style}>
        {content}
      </div>
    );
  };

  return (
    <div className="presentation-container">
      {Array.from({ length: totalPages + 1 }).map((_, index) => renderPage(index))}
      
      <Navigation
        currentPage={currentPage}
        totalPages={totalPages + 1}
        onNext={nextPage}
        onPrev={prevPage}
        onGoToPage={goToPage}
      />
    </div>
  );
};

export default Presentation;
