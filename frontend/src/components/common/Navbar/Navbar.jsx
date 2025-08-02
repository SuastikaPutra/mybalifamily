import React from "react";
import { Link } from "react-router-dom";
import NavbarLinks from "./NavbarLinks";
import NavbarAuthSection from "./NavbarAuthSection";
import useDropdown from "./hooks/useDropdown";

const Navbar = () => {
    const { isOpen: isMobileMenuOpen, toggle: toggleMobileMenu, close: closeMobileMenu } = useDropdown();

    const closeAllMenus = () => {
        closeMobileMenu();
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-md">
            <div className="container mx-auto sm:px-4 lg:px-8 sm:py-1 lg:py-2 flex justify-between items-center">
                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl font-bold text-gray-800 font-logo flex items-center"
                    onClick={closeAllMenus}
                >
                    <img
                        src="/images/mybalifamily-png.png"
                        alt="MyBaliFamily Logo"
                        loading="lazy"
                        className="h-20 mr-2"
                    />
                    My Bali Family
                </Link>

                <div className="md:hidden">
                    <button
                        onClick={toggleMobileMenu}
                        className="text-gray-500 hover:text-accents focus:outline-none"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                ></path>
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Desktop & Mobile Menu Wrapper */}
                <div
                    className={`
                        ${isMobileMenuOpen ? "block" : "hidden"}
                        md:flex items-center md:static
                        absolute top-full left-0 w-full
                        md:w-auto
                        bg-white md:bg-transparent
                        shadow-md md:shadow-none
                        py-4 md:py-0
                        border-t md:border-t-0 border-gray-200 md:border-transparent
                    `}
                >
                    <NavbarLinks closeAllMenus={closeAllMenus} />
                    <ul className="flex flex-col md:flex-row md:space-x-8 space-y-4 lg:space-y-0 px-4 md:px-0 md:ml-8">
                        <NavbarAuthSection closeAllMenus={closeAllMenus} />
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;