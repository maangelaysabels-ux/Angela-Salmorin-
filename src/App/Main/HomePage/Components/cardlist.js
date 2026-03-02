import React from 'react';
import ComicCard from '../../../../Components/ui/card';

export default function CardList() {
    const mangaData = [
        { id: 1, title: "Sailor Moon", price: "450", issue: "Vol. 1", sale: "NEW", img: "https://images.unsplash.com/photo-1620336655055-088d06e76fb0?w=500" },
        { id: 2, title: "Fruits Basket", price: "420", issue: "Vol. 12", sale: null, img: "https://images.unsplash.com/photo-1601850494422-3cf14624b0bb?w=500" },
        { id: 3, title: "Ouran High", price: "380", issue: "Vol. 5", sale: "HOT", img: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=500" },
        { id: 4, title: "Operation True LOVE", price: "550", issue: "Vol. 1", sale: null, img: "https://70eastbooks.com/cdn/shop/files/1_903e34e9-27aa-4896-bdf2-9616d335b68d.jpg?v=1727831140&width=823" },
        { id: 5, title: "Cardcaptor Sakura", price: "480", issue: "Vol. 2", sale: "-10%", img: "https://images.unsplash.com/photo-1634652027360-1e43b177e77b?w=500" },
        { id: 6, title: "Spy x Family", price: "500", issue: "Vol. 1", sale: null, img: "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=500" },
        { id: 7, title: "Kimi ni Todoke", price: "400", issue: "Vol. 10", sale: "SWEET", img: "https://images.unsplash.com/photo-1621478373722-155f946ef4fe?w=500" },
        { id: 8, title: "Wotakoi", price: "600", issue: "Vol. 4", sale: null, img: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=500" }
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', padding: '40px 8%' }}>
            {mangaData.map(m => <ComicCard key={m.id} {...m} image={m.img} />)}
        </div>
    );
}