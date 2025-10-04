import L from "leaflet";
import { Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";

// ---------- Types ----------
// Removed duplicate Risk type definition to avoid conflicts with the interface below.

export type ClimateData = {
  month: string;
  temp: number;
  rain: number;
};

export type WeatherVariable = {
  key: string;
  label: string;
  unit: string;
};

export type LocationMarkerProps = {
  onLocationSelect: (lat: number, lng: number) => void;
};

// ---------- Constants ----------
export const ACTIVITY_CATEGORIES: Record<string, string[]> = {
  "Nature & Leisure": [
    "Walking / Strolling",
    "Picnicking",
    "Camping",
    "Stargazing",
  ],
  "Land Sports & Fitness": ["Hiking", "Jogging / Running", "Cycling"],
  "Field & Team Sports": [
    "Football / Soccer",
    "Ultimate Frisbee",
    "Volleyball / Beach Volleyball",
  ],
  "Water Activities": [
    "Swimming (lake, sea, river, pool)",
    "Surfing / Bodyboarding",
  ],
  "Adventure & Extreme": ["Paragliding / Hang Gliding", "Ziplining"],
  "Outdoor Games & Fun": ["Kite Flying", "Archery"],
};

export const WEATHER_VARIABLES: WeatherVariable[] = [
  { key: "T2M", label: "Temperature", unit: "°C" },
  { key: "PRECTOTCORR", label: "Rainfall", unit: "mm/day" },
  { key: "WS10M", label: "Wind Speed", unit: "km/h" },
];

import { Thermometer, Snowflake, CloudRain } from "lucide-react";

export interface Risk {
  type: string;
  value: number;
  Icon: () => JSX.Element; // store as a component
}

// ---------- Constants ----------
export const risks: Risk[] = [
  {
    type: "Extreme Heat",
    value: 78,
    Icon: () => <Thermometer className="w-6 h-6 text-red-500" />,
  },
  {
    type: "Extreme Cold",
    value: 20,
    Icon: () => <Snowflake className="w-6 h-6 text-blue-500" />,
  },
  {
    type: "Heavy Rain",
    value: 65,
    Icon: () => <CloudRain className="w-6 h-6 text-blue-700" />,
  },
];
export const climateData: ClimateData[] = [
  { month: "Jan", temp: 15, rain: 30 },
  { month: "Feb", temp: 18, rain: 25 },
  { month: "Mar", temp: 22, rain: 40 },
  { month: "Apr", temp: 28, rain: 60 },
  { month: "May", temp: 32, rain: 80 },
  { month: "Jun", temp: 35, rain: 90 },
];

// ---------- Utility Functions ----------
export const getWeatherGradient = (condition?: string): string => {
  const baseBlue = "#1e3a5f";
  const topColor = (() => {
    switch (condition?.toLowerCase()) {
      case "rain":
      case "rainy":
        return "#4b0082";
      case "cloudy":
        return "#64748b";
      case "clear":
      case "sunny":
        return "#f59e0b";
      case "snow":
        return "#93c5fd";
      case "storm":
        return "#4338ca";
      default:
        return "#334155";
    }
  })();

  return `linear-gradient(to bottom, ${topColor} 0%, ${baseBlue} 80%)`;
};

export const handleDownloadJSON = (data: any) => {
  if (!data) return;
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "weather-details.json";
  link.click();
};

export const handleDownloadCSV = (data: any) => {
  if (!data) return;
  const headers = ["Risk Type,Likelihood (%)"];
  const rows = data.risks.map((r: Risk) => `${r.type},${r.value}`);
  const csv = [headers, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "weather-details.csv";
  link.click();
};
