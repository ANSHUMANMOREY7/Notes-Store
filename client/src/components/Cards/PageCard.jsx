import "./Cards.css";

const PageCard = ({
  children,
  className = "",
  variant = "default",
}) => {
  return (
    <div className={`page-card page-card-${variant} ${className}`}>
      {children}
    </div>
  );
};

export default PageCard;