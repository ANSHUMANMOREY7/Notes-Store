import { createElement } from "react";

const AnimatedIcon = ({
  icon,
  size = 48,
  strokeWidth = 1.5,
  className = "",
}) => {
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
        size,
        strokeWidth,
        className: "animated-icon-light",
      })}
    </span>
  );
};

export default AnimatedIcon;