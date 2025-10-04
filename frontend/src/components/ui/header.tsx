import React from 'react';

import { motion, useMotionValue } from "framer-motion";

const Header: React.FC = () => {
    return (
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/20 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center py-4 px-6">
          <motion.div
            className="mr-auto flex items-center gap-4 cursor-pointer"
            style={{
              WebkitMaskImage: "none",
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <motion.img
              src={
                isScrolled
                  ? "src/assets/Weatherly (1).svg"
                  : "src/assets/Weatherly.svg"
              }
              alt="Logo"
              className="h-12 rounded transition-all duration-500"
              whileHover={{ scale: 1.05 }}
              style={{
                transformOrigin: "center",
              }}
            />
            <motion.div
              className="text-sm hidden md:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div style={{ fontWeight: 700, color: "#0f172a" }}>Weatherly</div>
              <div style={{ fontSize: 11, color: "#475569" }}>
                Smart forecasts
              </div>
            </motion.div>
          </motion.div>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            {["Home", "Explore", "About", "Insights"].map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial="hidden"
                animate="show"
                variants={navLinkVariant}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="hover:text-gray-700 transition-colors text-gray-800"
                whileHover={{ scale: 1.05 }}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>
    );
};

export default Header;