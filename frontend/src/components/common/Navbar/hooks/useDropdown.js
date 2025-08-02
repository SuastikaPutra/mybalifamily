// src/components/common/Navbar/hooks/useDropdown.js
import { useState, useEffect, useRef } from "react";

const useDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggle = () => setIsOpen((prev) => !prev);
    const close = () => setIsOpen(false);

    return { isOpen, toggle, close, dropdownRef };
};

export default useDropdown;