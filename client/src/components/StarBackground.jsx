import { memo, useState, useEffect, useMemo } from 'react';

const coloredClasses = [
  "bg-purple-300",
  "bg-blue-200",
  "bg-yellow-200"
];

const makePositions = (count) =>
  Array.from({ length: count }, () => ({
    x: Math.floor(Math.random() * 95),
    y: Math.floor(Math.random() * 95),
  }));

const starStyle = (pos) => ({
  top: 0,
  left: 0,
  transform: `translate(${pos.x}vw, ${pos.y}vh)`,
});

const StarsBackground = ({semester}) => {
  const [shuffle, setShuffle] = useState(0);

  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches
  );

  useEffect(() => {
    const handler = () => setShuffle((n) => n + 1);

    window.addEventListener("stars-shuffle", handler);

    return () =>
      window.removeEventListener("stars-shuffle", handler);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const handler = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handler);

    return () =>
      mediaQuery.removeEventListener("change", handler);
  }, []);

const { small, medium, colored } = useMemo(() => ({
  small: makePositions(isMobile ? 12 : 18),
  medium: makePositions(isMobile ? 3 : 4),
  colored: makePositions(3),

  // shuffle intentionally triggers star position regeneration.
  // eslint-disable-next-line react-hooks/exhaustive-deps
}), [shuffle, isMobile, semester]);
  const animationClasses =
    "animate-pulse transition-transform duration-700 motion-reduce:animate-none motion-reduce:transition-none";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[5] pointer-events-none overflow-hidden"
    >
      {small.map((pos, i) => (
        <div
          key={`small-${i}`}
          className={`absolute w-1 h-1 bg-white rounded-full ${animationClasses}`}
          style={starStyle(pos)}
        />
      ))}

      {medium.map((pos, i) => (
        <div
          key={`med-${i}`}
          className={`absolute w-1.5 h-1.5 bg-white rounded-full ${animationClasses}`}
          style={starStyle(pos)}
        />
      ))}

      {colored.map((pos, i) => (
        <div
          key={`color-${i}`}
          className={`absolute w-2 h-2 ${coloredClasses[i]} rounded-full ${animationClasses}`}
          style={starStyle(pos)}
        />
      ))}
    </div>
  );
};

export default memo(StarsBackground);