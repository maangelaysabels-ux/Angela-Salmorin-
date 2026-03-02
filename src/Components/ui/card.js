import React from 'react';
import './card.css';

const ComicCard = ({ image, title, price, issue, sale }) => {
    return (
        <div className="manga-card">
            <div className="manga-img-box">
                {sale && <div className="manga-sale-tag">{sale}</div>}
                <img src={image} alt={title} />
            </div>
            <div className="manga-details">
                <p className="manga-vol">{issue}</p>
                <h3 className="manga-name">{title}</h3>
                <p className="manga-price">₱{price}</p>
            </div>
        </div>
    );
};

export default ComicCard;