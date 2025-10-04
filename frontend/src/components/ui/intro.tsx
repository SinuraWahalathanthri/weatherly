import React from "react";

import { motion, useMotionValue, useTransform } from "framer-motion";

const Intro: React.FC = () => (
    <>
     <div className=" w-full justify-center py-6 px-6 md:px-40 text-black mt-8">
            <div className="w-full justify-center">
              <motion.span
                className="text-2xl font-bold text-[#142636]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Plan your Perfect Day
              </motion.span>
              <br />
              <motion.span
                className="text-[#1a3243]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
              >
                Click on map & choose date and event to get weather forecast
              </motion.span>
            </div>
          </div></>
);

export default Intro;