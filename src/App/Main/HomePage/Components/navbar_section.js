import React from 'react';
// Corrected Path: Apat na akyat para makarating sa src folder
import Navbar from '../../../../Components/ui/navbar'; 

const NavbarSection = () => {
    return (
        <header style={{ 
            position: 'sticky', 
            top: 0, 
            zIndex: 1000, 
            backgroundColor: '#fff',
            borderBottom: '4px solid #000' // Bold comic style border
        }}>
            <Navbar />
        </header>
    );
};

export default NavbarSection;