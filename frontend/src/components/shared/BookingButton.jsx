import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const BookingButton = ({ itemTitle, itemType = 'tour' }) => {
    const handleWhatsAppBooking = () => {
        const message = `Hello, I am interested in ordering ${itemType}: ${itemTitle} (${window.location.href}). Can you provide more information?`;
        const whatsappNumber = '6281933023204';
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="mt-8 text-center">
            <button
                onClick={handleWhatsAppBooking}
                className="bg-primary-color hover:bg-primary text-white font-bold font-text py-3 px-8 rounded-lg text-sm md:text-md lg:text-lg inline-flex items-center justify-center transition duration-300" 
            >
                <FaWhatsapp className="w-6 h-6 mr-2" />
                Book Now via WhatsApp
            </button>
        </div>
    );
};

export default BookingButton;