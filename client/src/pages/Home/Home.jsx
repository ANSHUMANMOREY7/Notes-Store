import { memo } from 'react';
import { ChevronDown } from 'lucide-react';
import Video from './Video';
import HomeHeroText from './HomeHeroText';
import HomeBottomText from './HomeBottomText';
import Navbar from '../../components/Navbar/Navbar';

const Home = () => {

  const handleScroll = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("study-materials")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="home-screen">
      <Navbar />

      <div className="overflow-x-hidden overflow-y-auto">

       <div className="home-screen h-[100svh] md:h-screen w-screen absolute top-0 z-10">
          <Video />
        </div>

       <div className="home-screen w-screen h-[100svh] md:h-screen relative z-10 flex flex-col justify-center items-center">

          <HomeHeroText />

         {/* Scroll Indicator */}
<button
  type="button"
  onClick={handleScroll}
  className="home-scroll-indicator"
  aria-label="Scroll to study materials"
>
  <span>Scroll to Discover</span>

  <div className="scroll-arrows" aria-hidden="true">
    <ChevronDown />
    <ChevronDown />
    <ChevronDown />
  </div>
</button>
        </div>

        <div id="study-materials">
          <HomeBottomText />
        </div>

      </div>
    </div>
  );
};

export default memo(Home);