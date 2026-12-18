import { memo } from 'react';

const Video = () => {
  return (
    <div className="w-full h-full relative overflow-hidden">

      <video
        className="h-full w-full object-cover"
        src="https://cdn.pixabay.com/video/2015/10/16/1046-142621379_medium.mp4"
        autoPlay
        loop
        muted
      />

      {/* Existing dark overlay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      {/* Mobile bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[25%] bg-linear-to-b from-transparent to-black pointer-events-none md:hidden"></div>

    </div>
  );
};

export default memo(Video);