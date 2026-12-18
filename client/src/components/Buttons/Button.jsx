import { memo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Button.css";

const Button = ({
  label,
  onClick,
  to = "/Student",
  param,
  className = "",
  style = {},
  variant = "default",
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  instant = false,
}) => {
const navigate = useNavigate();
const clickTimer = useRef(null);

useEffect(() => {
  return () => clearTimeout(clickTimer.current);
}, []);

const handleClick = () => {
  if (disabled || clickTimer.current !== null) return;

  const isTouchDevice = window.matchMedia(
    "(hover: none) and (pointer: coarse)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const executeAction = () => {
    if (onClick) {
      onClick();
    } else if (variant === "default") {
      navigate(to, { state: param });
    }
  };

  if (
    !isTouchDevice ||
    reducedMotion ||
    instant ||
    type !== "button"
  ) {
    executeAction();
    return;
  }

  clickTimer.current = setTimeout(() => {
    clickTimer.current = null;
    executeAction();
  }, 180);
};

  // Preserve existing Home and Path buttons
  if (variant === "default") {
    return (
      <div className="main-btn font-[font1] font-bold weight-500">
        <button
          type={type}
          className={`button ${className}`}
          style={style}
          onClick={handleClick}
          disabled={disabled}
        >
          {label}
        </button>
      </div>
    );
  }

  // Shared styling for other buttons
  const buttonClass = `shared-btn shared-btn-${variant} ${className}`;

  // External links, such as View PDF
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={buttonClass}
        style={style}
      >
        {label}
      </a>
    );
  }

  // Regular action buttons
  return (
    <button
      type={type}
      className={buttonClass}
      style={style}
      onClick={handleClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default memo(Button);