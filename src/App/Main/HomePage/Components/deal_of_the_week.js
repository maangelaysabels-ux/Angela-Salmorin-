import React from 'react';
import './deal_of_the_week.css'; // Dito lang ito dapat nakalagay

const DealOfTheWeek = () => {
    return (
        <section className="aesthetic-deal-section">
            <div className="deal-overlay-bg"></div> 
            <div className="deal-glass-container">
                <div className="deal-text-side">
                    <span className="deal-label">✨ LIMITED BOOK OFFER</span>
                    <h1>Weekly <em>Special</em></h1>
                    <p>Exclusive box sets and rare manga volumes with aesthetic bookmarks!</p>
                    <div className="timer-aesthetic">
                        <div className="time-unit">02 <span>DAYS</span></div>
                        <div className="time-unit">12 <span>HRS</span></div>
                    </div>
                    <button className="shop-deal-btn">GRAB MY MANGA</button>
                </div>
                <div className="deal-image-side">
                    <img 
                        src="https://images.unsplash.com/photo-1592492159418-39f319320569?w=800" 
                        alt="Manga Collection" 
                        className="deal-main-img"
                    />
                    <div className="deal-sticker">30% OFF</div>
                </div>
            </div>
        </section>
    );
};

export default DealOfTheWeek;