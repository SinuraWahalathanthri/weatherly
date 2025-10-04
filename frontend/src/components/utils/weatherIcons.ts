import Cloudy from "../../assets/icons/cloudy.svg";
import Sunny from "../../assets/icons/day.svg";
import Rainy from "../../assets/icons/rainy-4.svg";
import storm from "../../assets/icons/thunder.svg";
import snow from "../../assets/icons/snowy-4.svg";


export const weatherIcons: Record<string, { icon: string; label: string }> = {
  Sunny: { icon: Sunny, label: "Sunny" },
  Cloudy: { icon: Cloudy, label: "Cloudy" },
  Rainy: { icon: Rainy, label: "Raining" },
  Storm: { icon: storm, label: "Stormy" },
  Snow: { icon: snow, label: "Snowing" },
};
