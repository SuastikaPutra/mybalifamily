// src/components/common/Navbar/hooks/useTourPackagesFetch.js
import { useState, useEffect } from "react";
import { getAllTourPackages } from "../../../../services/tourPackageService";

const useTourPackagesFetch = () => {
    const [tourPackages, setTourPackages] = useState([]);
    const [loadingPackages, setLoadingPackages] = useState(true);
    const [packageError, setPackageError] = useState(null);

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                const data = await getAllTourPackages();
                setTourPackages(data);
            } catch (err) {
                setPackageError("Failed to load Tour Packages.");
                console.error("Error fetching tour packages:", err);
            } finally {
                setLoadingPackages(false);
            }
        };
        fetchPackages();
    }, []);

    return { tourPackages, loadingPackages, packageError };
};

export default useTourPackagesFetch;