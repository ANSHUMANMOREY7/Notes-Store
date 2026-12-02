import "./Cards.css";

const PanelCard = ({ children, className = "" }) => {
  return (
    <div className={`panel-card ${className}`}>
      {children}
    </div>
  );
};

export default PanelCard;