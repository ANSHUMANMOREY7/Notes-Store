import { memo, useEffect, useRef } from 'react';

const Video = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isVisible = false;

    const updatePlayback = () => {
      if (isVisible && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.1 }
    );

    observer.observe(video);

    document.addEventListener(
      "visibilitychange",
      updatePlayback
    );

    return () => {
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updatePlayback
      );

      video.pause();
    };
  }, []);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src="https://cdn.pixabay.com/video/2015/10/16/1046-142621379_medium.mp4"
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-black opacity-60" />
    </div>
  );
};

export default memo(Video);