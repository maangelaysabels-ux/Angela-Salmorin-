import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 8%',
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid #fff0f5',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            {/* Logo */}
            <div style={{ fontSize: '1.6rem', fontWeight: '900', letterSpacing: '-1px' }}>
                GELA<span style={{ color: '#ffb6c1' }}>.COMICS</span>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: '40px', fontWeight: '600', fontSize: '0.9rem', color: '#555' }}>
                <span style={{ cursor: 'pointer', color: '#ffb6c1' }}>HOME</span>
                <span style={{ cursor: 'pointer' }}>NEW DROPS</span>
                <span style={{ cursor: 'pointer' }}>CATEGORIES</span>
                <span style={{ cursor: 'pointer' }}>ABOUT</span>
            </div>

            {/* Icons */}
            <div style={{ display: 'flex', gap: '20px', fontSize: '1.2rem', cursor: 'pointer' }}>
                <span>🔍</span>
                <span>🛒</span>
                <button style={{
                    padding: '10px 25px',
                    background: '#ffb6c1',
                    border: 'none',
                    color: '#fff',
                    borderRadius: '50px',
                    fontWeight: 'bold',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    boxShadow: '0 5px 15px rgba(255, 182, 193, 0.4)'
                }}>LOGIN</button>
            </div>
        </nav>
    );
};

export default Navbar;