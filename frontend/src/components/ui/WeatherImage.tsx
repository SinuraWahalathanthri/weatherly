"use client";

import React from "react";
import { motion } from "framer-motion";

import Cloudy from "../../assets/icons/cloudy.svg";
import Sunny from "../../assets/icons/day.svg";
import Rainy from "../../assets/icons/rainy-4.svg";

const weatherMap = {
  cloudy: Cloudy,
  sunny: Sunny,
  rainy: Rainy,
};

const WeatherCard = ({ weather = "cloudy", description = "Cloudy" }) => {
  const WeatherIcon = weatherMap[weather] || Cloudy;

  const iconVariants = {
    animate: {
      rotate:
        weather === "sunny"
          ? [0, 10, -10, 0]
          : weather === "windy"
          ? [0, 5, -5, 0]
          : 0,
      y: weather === "rainy" ? [0, 5, 0] : 0,
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 2,
      },
    },
  };

  return (
    <div className="text-right">
      <div className="flex flex-col justify-center items-center text-center">
        <motion.div variants={iconVariants} animate="animate">
          <WeatherIcon className="w-32 mx-auto" />
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="block mt-2 text-lg font-semibold"
        >
          {description}
        </motion.span>
      </div>
    </div>
  );
};

export default WeatherCard;
