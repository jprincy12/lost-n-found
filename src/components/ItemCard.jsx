// src/components/ItemCard.jsx

import React from 'react';
import './ItemCard.css'; // Make sure to create/update this CSS file

function ItemCard({ title, description, imageUrl, status }) { // Add status prop
  return (
    <div className={`item-card ${status ? `item-card--${status}` : ''}`}> {/* Dynamic class for status */}
      {/* Status Badge */}
      {status && (
        <span className={`item-status-badge item-status-badge--${status}`}>
          {status.toUpperCase()}
        </span>
      )}

      <div className="item-card__image-container">
        <img src={imageUrl} alt={title} className="item-card__image" />
      </div>
      <div className="item-card__content">
        <h3 className="item-card__title">{title}</h3>
        <p className="item-card__description">{description}</p>
        <button className="item-card__button">More Info</button>
      </div>
    </div>
  );
}

export default ItemCard;