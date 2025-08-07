import React from "react";
import { FaLinkedin, FaFacebookF, FaInstagram, FaTwitter, FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#15141B] text-white py-6 px-4 sm:py-10 sm:px-8 lg:py-12 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-16 items-start">
        <div className="flex flex-col items-start sm:items-center lg:items-start text-left sm:text-center lg:text-left">
          <div className="flex items-center mb-3 sm:mb-5 mx-auto sm:mx-0">
            <img
              src="/Logo-Png-new-e1731998796563-2048x517%201.svg"
              alt="Vellore Semicon Pvt Ltd"
              className="w-28 h-8 sm:w-44 sm:h-12 lg:w-52 lg:h-14 object-contain"
            />
          </div>
          <div className="text-xs sm:text-sm lg:text-base text-gray-300 leading-snug max-w-xs sm:max-w-sm lg:max-w-md mt-1 sm:mt-3">
            Advanced ESD Monitoring for a&nbsp;
            <br className="hidden sm:block" />
            Static-Free Environment
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-center lg:items-center text-left sm:text-center">
          <h5 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4 lg:mb-5">Contact Us</h5>
          <div className="flex flex-col gap-2 sm:gap-3 lg:gap-4 w-full max-w-xs sm:max-w-sm lg:max-w-md text-gray-300 text-xs sm:text-sm lg:text-base">
            <div className="flex items-start gap-2">
              <span className="mt-1 text-base sm:text-lg">📍</span>
              <address className="not-italic leading-tight">
                235, Binnamangala, II Floor, 13th Cross Road,<br />
                2nd Stage, Indiranagar,<br />
                Bangalore North, Bangalore – 560038, Karnataka
              </address>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg">📞</span>
              <a href="tel:+919003124399" className="hover:text-[#CB6B2C] transition-colors">
                +91 9003124399
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg text-red-500">✉️</span>
              <a href="mailto:info@velloresemicon.com" className="hover:text-[#CB6B2C] transition-colors">
                info@velloresemicon.com
              </a>
            </div>

          </div>
        </div>

        <div className="flex flex-col items-start sm:items-center lg:items-end text-left sm:text-center lg:text-right mt-6 sm:mt-0">
          <h5 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4 lg:mb-5">Connect with us</h5>
          <div className="flex gap-4 sm:gap-6 text-lg sm:text-xl justify-start sm:justify-center lg:justify-end w-full max-w-xs sm:max-w-sm lg:max-w-md">
            <a href="#" aria-label="LinkedIn" className="hover:text-[#CB6B2C] transition-colors">
              <FaLinkedin />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-[#CB6B2C] transition-colors">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-[#CB6B2C] transition-colors">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-[#CB6B2C] transition-colors">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Website" className="hover:text-[#CB6B2C] transition-colors">
              <FaGlobe />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
