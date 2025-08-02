import React from 'react';

const PopularDestinationCard = ({ destination }) => {
    const title = destination.title || 'Nama Destinasi';
    const mainImage = destination.main_image || '/assets/images/default-destination.jpg';
    const description = destination.description || 'Deskripsi destinasi populer ini.';

    return (
        <div className="overflow-hidden md:flex md:items-center mx-2 my-4">
            <div className="md:w-1/2">
                <img
                    src={mainImage}
                    alt={title}
                    loading="lazy"
                    className="w-full h-72 object-cover md:h-96"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/assets/images/default-destination.jpg' }}
                />
            </div>
            <div className="md:w-1/2 pt-4 lg:pt-0 px-0 md:px-4 lg:px-6">
                <h3 className="text-lg lg:text-2xl font-heading font-bold text-accent mb-4">{title}</h3>
                <p className="text-accent text-sm md:text-md lg:text-lg leading-relaxed text-justify">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default PopularDestinationCard;