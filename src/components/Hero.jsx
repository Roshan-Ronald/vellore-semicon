import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#05081a] via-[#161d49] to-[#01021d] overflow-hidden">

      <div className="absolute top-4 left-4 md:top-6 md:left-10 z-20 flex items-center">
        <img
          src="/Logo-Png-new-e1731998796563-2048x517%201.svg"
          alt="Vellore Semicon Pvt Ltd"
          className="w-40 md:w-52 lg:w-64 h-auto object-contain"
        />
      </div>

      <div className="absolute top-5 right-4 md:top-8 md:right-10 z-20 flex gap-3 md:gap-4">
        <a
          href="#contact"
          className="bg-white text-black border-0 px-4 py-1.5 md:px-6 md:py-2 font-medium text-xs md:text-sm hover:bg-gray-200 transition rounded"
        >
          Enquire
        </a>
        <a
          href="#login"
          className="border border-white text-white px-4 py-1.5 md:px-6 md:py-2 font-medium text-xs md:text-sm hover:bg-white hover:text-black transition rounded"
        >
          Log In
        </a>
      </div>

      <img
        src="/futuristic-blue-circuit-board-glowing-processor-modern-technology 1 (1).svg"
        alt="Decorative background"
        className="
          hidden md:block absolute right-20 bottom-0
          md:top-1/2 md:-translate-y-1/2
          max-h-[100%] max-w-[100%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[100%] xl:max-w-[100%]
          z-10 pointer-events-none select-none
        "
        style={{
          objectFit: 'contain',
          filter: 'drop-shadow(0 8px 32px rgba(38, 90, 255, 0.35)) drop-shadow(0 4px 32px rgba(0,0,0,0.25))'
        }}
      />

      <div className="container mx-auto flex items-start md:items-center min-h-[70vh] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 text-left px-4 md:pl-12 mt-20 md:mt-0"
        >
          <h1 className="text-3xl sm:text-6xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
            Advanced ESD Monitoring for a <br />
            Safer, Smarter, Static–Free <br />
            Environment
          </h1>
          <p className="text-base md:text-lg text-gray-300 mb-7">
            <span className="inline-block w-3 h-3 bg-blue-400 rounded-full mr-2 align-middle" />
            Real-time monitoring for wrist straps, workstations, and grounding systems to prevent ESD events and ensure compliance with global standards.
          </p>
          <button className="border border-white text-white px-6 py-2 text-base rounded cursor-pointer hover:bg-white hover:text-black transition font-medium">
            Know More
          </button>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
