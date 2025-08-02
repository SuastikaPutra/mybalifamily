// src/components/common/Navbar/NavbarDropdown.jsx
import React from "react";
import { Link } from "react-router-dom"; // Jika Anda menggunakan Link di dalamnya

const NavbarDropdown = ({
    title,
    isOpen,
    toggle,
    closeAllMenus,
    dropdownRef,
    children, // Konten dropdown
    isRightAligned = false, // Properti untuk menempatkan dropdown ke kanan
}) => {
    return (
        <li className="relative" ref={dropdownRef}>
            <button
                onClick={toggle}
                className="text-accents hover:text-primary transition duration-200 flex items-center focus:outline-none font-heading"
            >
                {title}
                <svg
                    className={`ml-1 w-4 h-4 transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                    ></path>
                </svg>
            </button>
            {isOpen && (
                <div
                    className={`md:absolute ${isRightAligned ? 'md:right-0' : 'md:left-0'} md:mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-300`}
                >
                    {children}
                </div>
            )}
        </li>
    );
};

export default NavbarDropdown;