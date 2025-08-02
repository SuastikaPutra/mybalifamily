// src/components/home/hooks/useHomeData.js
import { useState, useEffect } from "react";
import { getHomeData } from "../../../services/homeService"; // Sesuaikan path

const useHomeData = () => {
  const [homeData, setHomeData] = useState({
    popular_destinations: [],
    latest_activities: [],
    tour_packages_with_tours: [],
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const data = await getHomeData();
        setHomeData(data);
      } catch (err) {
        setError("Gagal memuat data halaman utama.");
        console.error("Error fetching home data:", err);
      }
    };

    fetchHomeData();
  }, []);

  return { homeData, error };
};

export default useHomeData;