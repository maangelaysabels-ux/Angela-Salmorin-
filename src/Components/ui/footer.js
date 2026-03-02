import React from 'react';
import './footer.css';

const Footer = () => {
    return (
        <footer className="gela-footer">
            <div className="footer-grid">
                <div className="footer-info">
                    <h3>GELA COMICS.</h3>
                    <p>Your sanctuary for the most aesthetic and heartwarming manga stories.</p>
                </div>
                
                <div className="footer-links">
                    <h4>SHOP</h4>
                    <ul><li>Shōjo</li><li>Josei</li><li>Romance</li></ul>
                </div>

                <div className="footer-newsletter">
                    <h4>STAY UPDATED</h4>
                    <div className="newsletter-box">
                        <input type="text" placeholder="Enter email..." />
                        <button>JOIN</button>
                    </div>
                </div>
            </div>
            <div className="footer-copyright">
                © 2026 GELA COMICS STORE. MADE WITH ✨ FOR MANGA LOVERS.
            </div>
        </footer>
    );
};

export default Footer;