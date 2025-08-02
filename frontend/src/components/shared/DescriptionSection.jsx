// src/components/shared/DescriptionSection.jsx
import React, { useState, useRef, useEffect } from 'react';

const DescriptionSection = ({ description }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTruncated, setIsTruncated] = useState(false);
    const descriptionRef = useRef(null); 
    const MAX_HEIGHT_PX = 150;

    useEffect(() => {
        if (descriptionRef.current) {
            if (descriptionRef.current.scrollHeight > MAX_HEIGHT_PX) {
                setIsTruncated(true);
            } else {
                setIsTruncated(false);
            }
        }
    }, [description]);

    if (!description) {
        return null;
    }

    const toggleExpansion = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="mb-8 text-accent font-text">
            <div
                ref={descriptionRef}
                className="prose max-w-none transition-all duration-500 ease-in-out text-sm md:text-md lg:text-lg" 
                style={{
                    maxHeight: isExpanded ? 'none' : `${MAX_HEIGHT_PX}px`,
                    overflow: 'hidden',
                }}
            >
                <div dangerouslySetInnerHTML={{ __html: description }}></div>
            </div>
            {isTruncated && (
                <button
                    onClick={toggleExpansion}
                    className="mt-4 text-primary hover:underline font-semibold"
                >
                    {isExpanded ? 'See Less' : 'See More'}
                </button>
            )}
        </div>
    );
};

export default DescriptionSection;