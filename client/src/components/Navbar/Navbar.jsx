import { memo, useState, useEffect, useRef, useCallback } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaBars, FaTimes } from "react-icons/fa";
import {LibraryBig,BookOpen,Info,Mail,ShieldCheck,LogOut,ChevronRight} from "lucide-react";
import AnimatedIcon from "../Icons/AnimatedIcon";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linksRef = useRef(null);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const isAdmin = Boolean(sessionStorage.getItem("adminToken"));

  const closeMenu = () => setIsMenuOpen(false);

  const moveIndicator = useCallback((element) => {
  if (window.matchMedia("(max-width: 767px)").matches) {
  return;
}
    if (!element) {
    setIndicator((prev) => ({ ...prev, opacity: 0 }));
    return;
  }
  
  setIndicator({
    left: element.offsetLeft,
    width: element.offsetWidth,
    opacity: 1,
  });
}, []);

const resetIndicator = useCallback(() => {
  const activeLink = linksRef.current?.querySelector(".bb.active");
  moveIndicator(activeLink);
}, [moveIndicator]);

useEffect(() => {
  const frameId = requestAnimationFrame(resetIndicator);

  window.addEventListener("resize", resetIndicator);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resetIndicator);
  };
}, [location.pathname, isAdmin, resetIndicator]);

const handleLogout = () => {
  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("staffDetails");
  navigate("/");
  closeMenu();
  toast.success("Logged out successfully!");
};
  return (
    <div className="navbar font-[font1]">
 <Link to="/" onClick={closeMenu} className="navbar-brand">
  <AnimatedIcon
    icon={LibraryBig}
    size={30}
    strokeWidth={1.5}
    className="text-purple-300"
  />

  <span className="icon-text">Notes Store</span>
</Link>
      <button
        type="button"
        className="nav-toggle"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? (
          <FaTimes aria-hidden="true" />
        ) : (
          <FaBars aria-hidden="true" />
        )}
      </button>

      <div
        id="primary-navigation"
        ref={linksRef}
        className={`navbar-links${isMenuOpen ? " is-open" : ""}`}
        onMouseLeave={resetIndicator}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            resetIndicator();
          }
        }}
      >
        <span
          className="nav-indicator"
          aria-hidden="true"
          style={{
            left: `${indicator.left}px`,
            width: `${indicator.width}px`,
            opacity: indicator.opacity,
          }}
        />
        <NavLink
          to="/Student"
          className="bb"
          onClick={closeMenu}
          onMouseEnter={(e) => moveIndicator(e.currentTarget)}
          onFocus={(e) => moveIndicator(e.currentTarget)}
        >
          <AnimatedIcon
  icon={BookOpen}
  size={20}
  strokeWidth={1.5}
  className="nav-link-icon"
/>
Notes
        </NavLink>

        <NavLink
          to="/about"
          className="bb"
          onClick={closeMenu}
          onMouseEnter={(e) => moveIndicator(e.currentTarget)}
          onFocus={(e) => moveIndicator(e.currentTarget)}
        >
        <AnimatedIcon
  icon={Info}
  size={20}
  strokeWidth={1.5}
  className="nav-link-icon"
/>
About Us
        </NavLink>

        <NavLink
          to="/contact"
          className="bb"
          onClick={closeMenu}
          onMouseEnter={(e) => moveIndicator(e.currentTarget)}
          onFocus={(e) => moveIndicator(e.currentTarget)}
        >
          <AnimatedIcon
  icon={Mail}
  size={20}
  strokeWidth={1.5}
  className="nav-link-icon"
/>
Contact Us
        </NavLink>


{/* Faculty Portal Divider */}
<div className="nav-divider" aria-hidden="true" />

{/* Faculty Portal */}
<NavLink
  to={isAdmin ? "/admin" : "/admin-login"}
  className={({ isActive }) =>
    `bb${isActive || location.pathname.toLowerCase() === "/staff-register" ? " active" : ""}`
  }
  onClick={closeMenu}
  onMouseEnter={(e) => moveIndicator(e.currentTarget)}
  onFocus={(e) => moveIndicator(e.currentTarget)}
>
  <AnimatedIcon
  icon={ShieldCheck}
  size={20}
  strokeWidth={1.5}
  className="nav-link-icon"
/>
  Faculty Portal
  <ChevronRight className="nav-link-arrow" size={18} />
</NavLink>

{/* Logout */}
{isAdmin && (
  <button
    type="button"
    className="bb logout-btn"
    onClick={handleLogout}
    onMouseEnter={() => moveIndicator(null)}
    onFocus={() => moveIndicator(null)}
  >
    <AnimatedIcon
  icon={LogOut}
  size={18}
  strokeWidth={1.5}
  className="nav-link-icon"
/>
    Logout
  </button>
)}
      </div>
    </div>
  );
};

export default memo(Navbar);