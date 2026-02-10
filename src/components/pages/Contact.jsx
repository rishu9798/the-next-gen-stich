import React from 'react';

const Contact = ({ data }) => {
  return (
    <div className="page contact-page">
      <div className="contact-pattern"></div>
      <div className="contact-accent-1"></div>
      <div className="contact-accent-2"></div>
      
      <div className="contact-content animate-fade-in-up">
        <h1 className="contact-heading">
          {data.heading.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index === 0 && <br />}
            </React.Fragment>
          ))}
        </h1>
        <h2 className="contact-subheading">{data.subheading}</h2>
        
        <div className="contact-details">
          {data.details.map((detail, index) => (
            <div
              key={index}
              className={`contact-item animate-slide-in-right delay-${300 + index * 200}`}
            >
              <a href={detail.link} target={detail.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                {detail.icon} {detail.text}
              </a>
            </div>
          ))}
        </div>
        
        <div className="contact-thank-you animate-fade-in delay-900">{data.thankYou}</div>
        <div className="contact-tagline animate-fade-in delay-1100">{data.tagline}</div>
      </div>
    </div>
  );
};

export default Contact;
