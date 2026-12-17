import { memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { LibraryBig } from "lucide-react";
import { FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";
import AnimatedIcon from "./Icons/AnimatedIcon";

const Footer = () => {
  const location = useLocation();
  const onStudentPage = location.pathname.toLowerCase() === "/student";

  const footerSections = [
    {
      title: "Study Resources",
      links: [1, 2, 3, 4].map((semester) => ({
        label: `Semester ${semester}`,
        to: `/Student?semester=${semester}`,
        reload: onStudentPage,
      })),
    },
    {
      title: "Explore",
      links: [
        { label: "Home", to: "/" },
        { label: "Study Resources", to: "/Student" },
        { label: "About Us", to: "/about" },
        { label: "Contact Us", to: "/contact" },
      ],
    },
    {
      title: "Faculty",
      links: [
        { label: "Faculty Portal", to: "/admin-login" },
        { label: "Faculty Registration", to: "/staff-register" },
      ],
    },
    {
      title: "Help & Support",
      links: [
        { label: "Contact Support", to: "/contact" },
        { label: "Report an Issue", to: "/contact" },
        { label: "Suggest Improvements", to: "/contact" },
      ],
    },
  ];

  return (
    <footer className="site-footer bg-transparent text-white py-8 md:py-12 mt-auto relative">

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* Footer Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 md:gap-16">

          {footerSections.map((section) => (
            <div key={section.title}>

              <h3 className="text-gray-200 font-medium text-sm md:text-base mb-4">
                {section.title}
              </h3>

              <ul className="space-y-3 md:space-y-4 text-sm text-gray-400">

                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      reloadDocument={link.reload}
                      className="hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

        {/* Bottom Branding and Social Links */}
        <div className="mt-10 md:mt-14 flex flex-wrap items-center justify-between gap-6">

          <div>
            <Link to="/" className="flex items-center gap-3">

              <AnimatedIcon
                icon={LibraryBig}
                size={27}
                strokeWidth={1.5}
                className="text-purple-300"
              />

              <span className="font-[font1] text-xl md:text-2xl text-white">
                Notes Store
              </span>

            </Link>

            <p className="text-xs md:text-sm text-gray-400 mt-3">
              Built for MCA students.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 text-gray-400 text-lg">

            <a
              href="mailto:asnhuamnmorey2@gmail.com"
              className="hover:text-white transition-colors"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://www.instagram.com/anshumxnn_27/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/in/anshuman-morey/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Copyright */}
        <div className="mt-5 pt-4 border-t border-white/10 text-xs text-gray-400">

          &copy; {new Date().getFullYear()} Notes Store.
          All rights reserved.

        </div>

      </div>

    </footer>
  );
};

export default memo(Footer);