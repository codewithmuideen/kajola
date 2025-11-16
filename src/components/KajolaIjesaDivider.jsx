import React from "react";
import { motion } from "framer-motion";

const KajolaIjesaDivider = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900">
      {/* Animated Waves / Divider */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="w-full h-full bg-gradient-to-r from-amber-600 via-purple-700 to-red-600 opacity-20 blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "mirror" }}
        />
      </div>

      {/* Divider Shape SVG */}
      <div className="relative w-full -mt-1">
        <svg
          className="w-full h-32 md:h-48"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="url(#grad)"
            fillOpacity="1"
            d="M0,160L48,149.3C96,139,192,117,288,122.7C384,128,480,160,576,176C672,192,768,192,864,176C960,160,1056,128,1152,112C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#fc4b4b" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Optional Text / Callout */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg">
          <hr />
        </h2>
      </motion.div>
    </section>
  );
};

export default KajolaIjesaDivider;
