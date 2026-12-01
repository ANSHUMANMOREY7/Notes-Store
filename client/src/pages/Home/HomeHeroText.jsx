import { memo } from 'react';

const HomeHeroText = () => {
  return (
    <div className="flex flex-col items-center gap-4 md:gap-6">

      <h2
        className="home-hero-title font-[Font1] font-bold text-center text-white drop-shadow-2xl leading-none"
        style={{ fontSize: 'min(170px, 10vw)' }}
      >
        Notes Store
      </h2>

      <h2 className="home-hero-subtitle font-[Font1] text-center text-[50px] text-white font-black tracking-tighter opacity-90 drop-shadow-2xl leading-tight">
        Skip the Fluff. Get the Notes.
      </h2>

    </div>
  );
};

export default memo(HomeHeroText);