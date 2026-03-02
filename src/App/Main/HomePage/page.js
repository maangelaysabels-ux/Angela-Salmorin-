import React from 'react';
import NavbarSection from './Components/navbar_section';
import Hero from './Components/hero';
import DealOfTheWeek from './Components/deal_of_the_week';
import CardList from './Components/cardlist';
import Footer from '../../../Components/ui/footer';

export default function HomePage() {
    return (
        <div style={{ backgroundColor: '#fffafa' }}>
            <NavbarSection />
            
            {/* 1. HERO SECTION */}
            <Hero />

            {/* 2. TRENDY PRODUCTS SECTION with Manga Pattern Background */}
            <section style={{ 
                padding: '100px 8%', 
                position: 'relative',
                overflow: 'hidden',
                // Manga Panel Background Pattern
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.92)), 
                                 url('https://img.freepik.com/premium-vector/manga-comic-book-layout-background-strip-strips-page_625492-41.jpg')`,
                backgroundSize: '500px', 
                backgroundRepeat: 'repeat',
                textAlign: 'center'
            }}>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h4 style={{ color: '#ffb6c1', letterSpacing: '5px', fontWeight: '800', marginBottom: '10px' }}>
                        ✨ GELA'S FAVORITES ✨
                    </h4>
                    <h2 style={{ 
                        fontSize: '4rem', 
                        fontFamily: 'Playfair Display, serif', 
                        marginBottom: '60px',
                        textShadow: '2px 2px 0px #fff' 
                    }}>
                        Trendy <em>Manga</em> Products
                    </h2>
                    
                    {/* Ang iyong 8 Items na CardList */}
                    <CardList />
                </div>
            </section>

            {/* 3. DEAL OF THE WEEK */}
            <DealOfTheWeek />

            <Footer />
        </div>
    );
}