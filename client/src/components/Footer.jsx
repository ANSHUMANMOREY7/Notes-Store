import { memo } from 'react';
import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="site-footer bg-black text-white py-6 md:py-10 mt-auto">

      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-7 md:gap-16">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-white text-[28px] md:text-[33px] font-bold mb-3 md:mb-4 font-[font1]">
            Notes Store
          </h2>

          <p className="text-sm">
            Your go-to hub for organized MCA notes, study materials, and productivity resources.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3 md:mb-4 text-xl md:text-[25px]">
            Quick Links
          </h3>

          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-purple-500 transition">Home</a></li>
            <li><a href="/about" className="hover:text-purple-500 transition">About</a></li>
            <li><a href="/contact" className="hover:text-purple-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="min-w-0">
          <h3 className="text-white font-semibold mb-3 md:mb-4 text-xl md:text-[25px]">
            Support
          </h3>

          <ul className="space-y-2 text-sm">
            <li><a href="/privacy" className="hover:text-purple-500 transition">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-purple-500 transition">Terms of Service</a></li>
            <li>
              <a href="" className="hover:text-purple-500 transition break-all md:break-normal">
                support@notesstore.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-white font-semibold mb-3 md:mb-4 text-xl md:text-[22px]">
            Connect With Us
          </h3>

          <div className="flex space-x-4">
            <a href="mailto:asnhuamnmorey2@gmail.com" className="hover:text-red-600 text-xl" aria-label="Email">
              <FaEnvelope />
            </a>

            <a href="https://www.instagram.com/anshumxnn_27/?hl=en" target="_blank" rel="noreferrer" className="hover:text-pink-500 text-xl" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/in/anshuman-morey/" target="_blank" rel="noreferrer" className="hover:text-blue-500 text-xl" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center mt-6 md:mt-10 pt-4 md:pt-6 border-t border-gray-800 text-xs">
        &copy; {new Date().getFullYear()} Notes Store. All rights reserved.
      </div>

    </footer>
  );
};

export default memo(Footer);