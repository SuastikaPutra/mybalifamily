// src/components/common/Navbar/NavbarLinks.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import NavbarDropdown from "./NavbarDropdown";
import useTourPackagesFetch from "./hooks/useTourPackagesFetch"; // Import hook
import useDropdown from "./hooks/useDropdown"; // Import hook

const NavbarLinks = ({ closeAllMenus }) => {
    const { tourPackages, loadingPackages, packageError } = useTourPackagesFetch();
    const { isOpen: isTourPackageDropdownOpen, toggle: toggleTourPackageDropdown, dropdownRef: tourPackageDropdownRef } = useDropdown();

    const getNavLinkClass = ({ isActive }) =>
        `text-accents hover:text-primary transition duration-200 font-heading ${
            isActive ? "font-bold text-primary" : ""
        }`;

    return (
        <ul className="flex flex-col md:flex-row space-x-6 space-y-4 lg:space-y-0 px-4">
            <li>
                <NavLink to="/" className={getNavLinkClass} onClick={closeAllMenus}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/about-us" className={getNavLinkClass} onClick={closeAllMenus}>
                    About Us
                </NavLink>
            </li>
            <li>
                <NavLink to="/activities" className={getNavLinkClass} onClick={closeAllMenus}>
                    Activities
                </NavLink>
            </li>

            <NavbarDropdown
                title="Tour Packages"
                isOpen={isTourPackageDropdownOpen}
                toggle={toggleTourPackageDropdown}
                closeAllMenus={closeAllMenus}
                dropdownRef={tourPackageDropdownRef}
            >
                {loadingPackages ? (
                    <p className="px-4 py-2 text-gray-500 text-sm">Loading...</p>
                ) : packageError ? (
                    <p className="px-4 py-2 text-red-500 text-sm">Error loading packages.</p>
                ) : tourPackages.length > 0 ? (
                    tourPackages.map((pkg) => (
                        <div>
                        <NavLink
                            key={pkg.id}
                            to={`/tour-packages/${pkg.slug}`}
                            className="font-heading block px-4 py-2 text-sm text-accents hover:bg-gray-100"
                            onClick={closeAllMenus}
                        >
                            {pkg.name}
                        </NavLink>
                        </div>
                    ))
                ) : (
                    <p className="px-4 py-2 text-gray-500 text-sm">No packages found.</p>
                )}
            </NavbarDropdown>

            <li>
                <NavLink to="/why-were-different" className={getNavLinkClass} onClick={closeAllMenus}>
                    Why We're Different
                </NavLink>
            </li>
        </ul>
    );
};

export default NavbarLinks;