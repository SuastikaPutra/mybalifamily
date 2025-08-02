// src/components/common/Navbar/hooks/useActivitiesFetch.js
import { useState, useEffect } from 'react';
import { getAllActivities } from '../../../../services/activityService'; // Sesuaikan path

const useActivitiesFetch = () => {
    const [activities, setActivities] = useState([]);
    const [loadingActivities, setLoadingActivities] = useState(true);
    const [activityError, setActivityError] = useState(null);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                setLoadingActivities(true);
                const data = await getAllActivities();
                setActivities(data);
            } catch (err) {
                setActivityError("Failed to fetch activities.");
                console.error("Error fetching activities:", err);
            } finally {
                setLoadingActivities(false);
            }
        };

        fetchActivities();
    }, []);

    return { activities, loadingActivities, activityError };
};

export default useActivitiesFetch;