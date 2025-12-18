import "./Card.css";
import React, { useState } from 'react';

// Card Component
export default function Card({ bgGradient, textColor, cardData  }) {
  return (
    <div className={`card ${bgGradient}`}>
      <div className="card-header">
        <div className="card-info">
          <h2 className={`card-title ${textColor}`}>
            {cardData.name}
          </h2>
          <p className={`card-subtitle ${textColor}`}>{cardData.position}</p>
        </div>
        <div className={`card-logo ${textColor}`}>
          <div className="logo-outer">
            <div className="logo-inner"></div>
          </div>
          <p className="logo-text">{cardData.companyName}</p>
        </div>
      </div>

      <div className={`card-contact ${textColor}`}>
        <div className="contact-item">
          <span className="contact-icon">📱</span>
          <span>{cardData.phone}</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <span>{cardData.email}</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">🌐</span>
          <span>{cardData.website}</span>
        </div>
      </div>
    </div>
  );
};