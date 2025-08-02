import React from 'react';

const CustomItineraryPrompt = ({ whatsappNumber = '6281933023204', message = 'Hello, I want to design my dream tour package!' }) => {
    const getWhatsappLink = () => {
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    };

    return (
        <div className="bg-gray-100 p-6 rounded-lg text-center shadow-sm">
            <p className="font-text text-gray-700 text-sm md:text-md lg:text-lg leading-relaxed">
                Does the itinerary above not suit you?
                <a
                    href={getWhatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-semibold underline ml-2 mr-2"
                >
                    Click Here
                </a>
                to design your own dream tour package.
            </p>
        </div>
    );
};

export default CustomItineraryPrompt;