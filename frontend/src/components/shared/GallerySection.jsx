// src/components/shared/GallerySection.jsx
import React from 'react';

const GallerySection = ({ gallery, title }) => {
    if (!gallery || gallery.length === 0) {
        return null;
    }
    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-heading">Galeri Foto</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((imgSrc, index) => (
                    <img
                        key={index}
                        src={imgSrc}
                        alt={`${title} - Galeri ${index + 1}`}
                        loading="lazy"
                        className="w-full h-48 object-cover rounded-lg shadow-sm"
                        onError={(e) => { e.target.onerror = null; e.target.src = '/assets/images/placeholder.jpg' }}
                    />
                ))}
            </div>
        </div>
    );
};

export default GallerySection;