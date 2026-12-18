import { createElement, useEffect, useRef } from "react";

const AnimatedIcon = ({
  icon,
  size = 48,
  strokeWidth = 1.5,
  className = "",
}) => {
  const lightRef = useRef(null);

  useEffect(() => {
    const svg = lightRef.current;
    if (!svg) return;

    const shapes = Array.from(
      svg.querySelectorAll(
        "path, line, circle, rect, polyline, polygon, ellipse"
      )
    );

    const lengths = shapes.map((shape) =>
      shape.getTotalLength()
    );

    const totalLength = lengths.reduce(
      (total, length) => total + length,
      0
    );

    let offset = 0;

    shapes.forEach((shape, index) => {
shape.style.setProperty("--path-offset", `${offset}px`);
shape.style.setProperty("--total-length", `${totalLength}px`);

      offset += lengths[index];
    });

    svg.classList.add("light-ready");
  }, [icon]);

  return (
    <span
      className={`animated-icon relative inline-flex shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Original Icon */}
      {createElement(icon, {
        size,
        strokeWidth,
      })}

      {/* Travelling Light */}
      {createElement(icon, {
        ref: lightRef,
        size,
        strokeWidth,
        className: "animated-icon-light",
      })}
    </span>
  );
};

export default AnimatedIcon;