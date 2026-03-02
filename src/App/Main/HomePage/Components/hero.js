import React from 'react';
import './hero.css';

const Hero = () => {
    return (
        <section className="hero-container">
            {/* Manga Page Texture Overlay */}
            <div className="manga-texture"></div>
            
            <div className="hero-flex">
                {/* Left Side: Content Area */}
                <div className="hero-text-area">
                    <span className="hero-badge">✨ GELA'S EXCLUSIVE 2026</span>
                    <h1 className="hero-title">
                        Your Next <br/> 
                        <span>Favorite Page.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Dive into curated Shōjo and Josei manga collections. 
                        From classic heart-tugging tales to new aesthetic releases.
                    </p>
                    <div className="hero-btn-group">
                        <button className="hero-btn-primary">START READING</button>
                        <button className="hero-btn-secondary">BROWSE SHELF</button>
                    </div>
                </div>

                {/* Right Side: Comic/Book Focus Panel */}
                <div className="hero-book-panel">
                    <div className="book-stack-card">
                        <img 
                            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800" 
                            alt="Manga Stack" 
                            className="main-book-img"
                        />
                        {/* Overlay label para sa "Books" vibe */}
                        <div className="floating-price-tag">NEW ARRIVALS</div>
                    </div>
                    
                    {/* Secondary decorative book image */}
                    <div className="book-small-card">
                        <img 
                            src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400" 
                            alt="Book pages" 
                        />
                    </div>
                </div>
            </div>

            {/* Aesthetic Floating Elements */}
            <div className="aesthetic-sparkle s1">✨</div>
            <div className="aesthetic-sparkle s2">🌸</div>
        </section>
    );
};

export default Hero;