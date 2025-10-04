# backend/main.py

from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import requests
import numpy as np
from activity_rules import ACTIVITY_THRESHOLDS

app = FastAPI(title="NASA Weather Prediction API")

origins = ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

POWER_API_URL = "https://power.larc.nasa.gov/api/temporal/daily/point"
API_PARAMS = "T2M,PRECTOTCORR,WS10M"
WINDOW_DAYS = 7   # +/- days for averaging

class WeatherRequest(BaseModel):
    lat: float
    lon: float
    startDate: str
    endDate: str
    activity: str
    variables: dict

def subtract_years(d: datetime, years: int) -> datetime:
    try:
        return d.replace(year=d.year - years)
    except ValueError:
        return d.replace(year=d.year - years, day=28)

def fetch_nasa_data(lat: float, lon: float, start_date: str, end_date: str) -> dict:
    start_fmt = start_date.replace('-', '')
    end_fmt = end_date.replace('-', '')
    params = {
        "parameters": API_PARAMS,
        "community": "RE",
        "longitude": lon,
        "latitude": lat,
        "start": start_fmt,
        "end": end_fmt,
        "format": "JSON"
    }
    try:
        response = requests.get(POWER_API_URL, params=params, timeout=20)
        print("Fetching:", response.url)
        response.raise_for_status()
        data = response.json()
        return data.get("properties", {}).get("parameter", {})
    except Exception as e:
        print("NASA fetch error:", e)
        return {}

def analyze_suitability(avg_data: dict, activity: str) -> list:
    advice = []
    rules = ACTIVITY_THRESHOLDS.get(activity.lower(), None)
    if not rules:
        return [f"No rules found for {activity}"]

    temp = avg_data.get('T2M')
    rain = avg_data.get('PRECTOTCORR')
    wind = avg_data.get('WS10M')

    if temp is not None and rules.get('T2M'):
        min_t, max_t = rules['T2M']
        if temp < min_t:
            advice.append(f"Too cold ({temp}°C). Better above {min_t}°C.")
        elif temp > max_t:
            advice.append(f"Too hot ({temp}°C). Best below {max_t}°C.")

    if rain is not None and rules.get('PRECTOTCORR'):
        _, max_r = rules['PRECTOTCORR']
        if rain > max_r:
            advice.append(f"Too rainy ({rain}mm/day). Unsuitable.")
        elif rain > 0.5:
            advice.append("Moderate chance of rain.")

    if wind is not None and rules.get('WS10M'):
        min_w, max_w = rules['WS10M']
        if wind > max_w:
            advice.append(f"Too windy ({wind:.1f} km/h). Unsafe.")
        elif wind < min_w:
            advice.append(f"Not enough wind ({wind:.1f} km/h).")

    if not advice:
        advice.append(f"Excellent weather for {activity}!")

    return advice

@app.post("/predict")
def predict_weather(req: WeatherRequest):
    start_date = datetime.strptime(req.startDate, '%Y-%m-%d')
    end_date = datetime.strptime(req.endDate, '%Y-%m-%d')
    date_range = [start_date + timedelta(days=d) for d in range((end_date - start_date).days + 1)]

    # --- Fetch once per year ---
    historical_data = {}
    for year_offset in range(1, 4):  # 3 previous years
        hist_start = subtract_years(start_date - timedelta(days=WINDOW_DAYS), year_offset)
        hist_end = subtract_years(end_date + timedelta(days=WINDOW_DAYS), year_offset)
        year_key = start_date.year - year_offset
        historical_data[year_key] = fetch_nasa_data(req.lat, req.lon,
                                                    hist_start.strftime('%Y-%m-%d'),
                                                    hist_end.strftime('%Y-%m-%d'))

    final_predictions = {}

    # --- Build predictions for each future date ---
    for future_date in date_range:
        daily_values = {var: [] for var in API_PARAMS.split(',')}

        for year_key, year_data in historical_data.items():
            target_date = subtract_years(future_date, start_date.year - year_key)
            target_str = target_date.strftime("%Y%m%d")

            for var in daily_values.keys():
                if var in year_data and target_str in year_data[var]:
                    val = float(year_data[var][target_str])
                    if val != -999.0:
                        if var == "WS10M":
                            val *= 3.6  # convert m/s → km/h
                        daily_values[var].append(val)

        # Average values
        daily_avg_prediction = {}
        for var, values in daily_values.items():
            daily_avg_prediction[var] = round(np.mean(values), 2) if values else None

        advice = analyze_suitability(daily_avg_prediction, req.activity)
        final_predictions[future_date.strftime('%Y-%m-%d')] = {
            "T2M": daily_avg_prediction.get("T2M"),
            "PRECTOTCORR": daily_avg_prediction.get("PRECTOTCORR"),
            "WS10M": daily_avg_prediction.get("WS10M"),
            "advice": advice,
        }

    return {
        "location": {"lat": req.lat, "lon": req.lon},
        "activity": req.activity,
        "date_range": f"{req.startDate} to {req.endDate}",
        "predictions": final_predictions,
    }
