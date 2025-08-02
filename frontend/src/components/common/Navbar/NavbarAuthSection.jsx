// src/components/common/Navbar/NavbarAuthSection.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";
import useDropdown from "./hooks/useDropdown"; // Import hook
import NavbarDropdown from "./NavbarDropdown"; // Reusable Dropdown component

const NavbarAuthSection = ({ closeAllMenus }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const {
    isOpen: isProfileDropdownOpen,
    toggle: toggleProfileDropdown,
    dropdownRef: profileDropdownRef,
  } = useDropdown();

  const handleLogout = () => {
    logout();
    closeAllMenus();
  };

  const getNavLinkClass = ({ isActive }) =>
    `text-accents hover:text-primary transition duration-200 font-heading ${
      isActive ? "font-bold text-primary" : ""
    }`;

  return (
    <>
      {!isAuthenticated ? (
        <>
          <li>
            <NavLink
              to="/login"
              className={getNavLinkClass}
              onClick={closeAllMenus}
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={getNavLinkClass}
              onClick={closeAllMenus}
            >
              Register
            </NavLink>
          </li>
        </>
      ) : (
        <NavbarDropdown
          title={
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 font-bold">
                {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              {/* <span className="hidden lg:inline">{user?.name || 'User'}</span> */}
            </div>
          }
          isOpen={isProfileDropdownOpen}
          toggle={toggleProfileDropdown}
          closeAllMenus={closeAllMenus}
          dropdownRef={profileDropdownRef}
          isRightAligned={true} // Agar dropdown profile muncul di kanan
        >
          <div className="block px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
            Halo, {user?.name || "User"}!
          </div>
          {/* <NavLink
            to="/profile"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            onClick={closeAllMenus}
          >
            Profil Saya
          </NavLink> */}
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
          >
            Logout
          </button>
        </NavbarDropdown>
      )}
    </>
  );
};

export default NavbarAuthSection;
