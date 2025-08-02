// src/pages/Home.jsx
import React from "react";
import PopularDestinationSection from "../components/home/PopularDestinationSection";
import TourPackagesSection from "../components/home/TourPackagesSection";
import LatestActivitiesSection from "../components/home/ActivitiesSection";
import VideoSection from "../components/home/VideoSection";
import useHomeData from "../components/home/hooks/useHomeData";
import video from "../assets/videos/mybalifamily-video.mp4";
// import ReactPlayer from "react-player";
const Home = () => {
  const { homeData, error } = useHomeData();

  if (error)
    return (
      <div className="text-center text-red-500 py-10 text-xl">{error}</div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 border-b border-b-gray-300 pt-20 lg:pt-24">
      {" "}
      <VideoSection video={video} />
      <PopularDestinationSection destinations={homeData.popular_destinations} />
      <TourPackagesSection
        tourPackagesWithTours={homeData.tour_packages_with_tours}
      />
      <LatestActivitiesSection activities={homeData.latest_activities} />
    </div>
  );
};

export default Home;
