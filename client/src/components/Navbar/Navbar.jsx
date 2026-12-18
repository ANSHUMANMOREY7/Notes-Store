import { memo, useState, useEffect, useRef, useCallback } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaBars, FaTimes } from "react-icons/fa";
import {
  LibraryBig,
  BookOpen,
  Info,
  Mail,
  ShieldCheck,
  LogOut,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

import AnimatedIcon from "../Icons/AnimatedIcon";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/Student", label: "Notes", icon: BookOpen },
  { to: "/about", label: "About Us", icon: Info },
  { to: "/contact", label: "Contact Us", icon: Mail },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const profileRef = useRef(null);
  const linksRef = useRef(null);

  // Staff session
  const isAdmin = Boolean(sessionStorage.getItem("adminToken"));

  const staffDetails = isAdmin
    ? JSON.parse(sessionStorage.getItem("staffDetails") || "null")
    : null;

  const staffName = staffDetails?.name || "Faculty Member";
  const staffEmail = staffDetails?.email || "";
  const staffInitial = staffName.charAt(0).toUpperCase();

  const closeMenu = () => setIsMenuOpen(false);

  // Desktop navigation indicator
  const moveIndicator = useCallback((element) => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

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
    moveIndicator(linksRef.current?.querySelector(".bb.active"));
  }, [moveIndicator]);

  const handleLinkIndicator = (event) => {
    moveIndicator(event.currentTarget);
  };

  useEffect(() => {
    const frameId = requestAnimationFrame(resetIndicator);

    window.addEventListener("resize", resetIndicator);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resetIndicator);
    };
  }, [location.pathname, isAdmin, resetIndicator]);

  // Close staff profile dropdown
  useEffect(() => {
    if (!isProfileOpen) return;

    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isProfileOpen]);

  // Staff logout
  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("staffDetails");

    setIsProfileOpen(false);
    navigate("/");
    closeMenu();

    toast.success("Logged out successfully!");
  };

  return (
    <div className="navbar font-[font1]">

      {/* Branding */}
      <Link to="/" onClick={closeMenu} className="navbar-brand">
        <AnimatedIcon
          icon={LibraryBig}
          size={30}
          strokeWidth={1.5}
          className="text-purple-300"
        />
        <span className="icon-text">Notes Store</span>
      </Link>

      {/* Mobile Hamburger */}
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

      {/* Navigation */}
      <div
        id="primary-navigation"
        ref={linksRef}
        className={`navbar-links${isMenuOpen ? " is-open" : ""}`}
        onMouseLeave={resetIndicator}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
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

        {/* Main Navigation Links */}
        {NAV_LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className="bb"
            onClick={closeMenu}
            onMouseEnter={handleLinkIndicator}
            onFocus={handleLinkIndicator}
          >
            <AnimatedIcon
              icon={icon}
              size={20}
              strokeWidth={1.5}
              className="nav-link-icon"
            />
            {label}
          </NavLink>
        ))}

        <div className="nav-divider" aria-hidden="true" />

        {/* Faculty Portal */}
        <NavLink
          to={isAdmin ? "/admin" : "/admin-login"}
          className={({ isActive }) =>
            `bb${
              isActive ||
              location.pathname.toLowerCase() === "/staff-register"
                ? " active"
                : ""
            }`
          }
          onClick={closeMenu}
          onMouseEnter={handleLinkIndicator}
          onFocus={handleLinkIndicator}
        >
          <AnimatedIcon
            icon={ShieldCheck}
            size={20}
            strokeWidth={1.5}
            className="nav-link-icon"
          />

          <span className="faculty-portal-label">
            Faculty Portal
          </span>

          {isAdmin && staffDetails?.name && (
            <span className="mobile-staff-info">
              <span className="mobile-staff-name">
                {staffName}
              </span>
              <span className="mobile-staff-email">
                {staffEmail}
              </span>
            </span>
          )}

          <ChevronRight className="nav-link-arrow" size={18} />
        </NavLink>

        {/* Desktop Staff Profile */}
        {isAdmin && (
          <div className="staff-profile" ref={profileRef}>
            <button
              type="button"
              className="staff-profile-btn"
              aria-label="Staff profile"
              aria-expanded={isProfileOpen}
              onClick={() => setIsProfileOpen((open) => !open)}
              onMouseEnter={resetIndicator}
            >
              <span className="staff-avatar">
                {staffInitial}
              </span>

              <ChevronDown
                size={16}
                className={`staff-profile-arrow${isProfileOpen ? " is-open" : ""}`}
              />
            </button>

            {isProfileOpen && (
              <div className="staff-profile-dropdown">
                <div className="staff-dropdown-info">
                  <span className="staff-dropdown-name">
                    {staffName}
                  </span>

                  <span className="staff-profile-role">
                    Faculty Member
                  </span>

                  <span className="staff-dropdown-email">
                    {staffEmail}
                  </span>
                </div>

                <div className="staff-dropdown-divider" />

                <button
                  type="button"
                  className="staff-dropdown-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={18} strokeWidth={1.5} />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mobile Logout */}
        {isAdmin && (
          <button
            type="button"
            className="bb logout-btn mobile-logout"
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