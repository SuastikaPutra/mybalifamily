import React, { useState } from "react";
import ReactPlayer from "react-player";
import { CiPlay1 } from "react-icons/ci";
import { TbMusic, TbMusicOff  } from "react-icons/tb";
import { IoPlayOutline } from "react-icons/io5";

const VideoSection = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(true); // autoplay aktif
  const [isMuted, setIsMuted] = useState(true);     // mulai dengan suara mati

  const handleVideoClick = () => {
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-black"
      style={{ height: "84vh" }}
      onClick={handleVideoClick}
    >
      <ReactPlayer
        url={video}
        playing={isPlaying}
        muted={isMuted}
        loop
        width="100%"
        height="100%"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 object-cover pointer-events-none"
      />

      {/* Play button jika belum main */}
      {!isPlaying && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(true);
          }}
          className="absolute z-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
        >
          <IoPlayOutline className="text-white font-thin text-3xl lg:text-6xl" />
        </button>
      )}

      {/* Mute toggle button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-4 right-4 z-20 rounded-full p-3 shadow-lg transition-all"
      >
        {isMuted ? (
          <TbMusicOff className="text-xl text-white" />
        ) : (
          <TbMusic className="text-xl text-white" />
        )}
      </button>
    </div>
  );
};

export default VideoSection;
