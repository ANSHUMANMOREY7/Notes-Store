import { memo } from "react";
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
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(to, { state: param });
    }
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
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default memo(Button);