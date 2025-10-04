# backend/activity_rules.py

# Thresholds defined as: (min_optimal, max_optimal, max_tolerable_rain, max_tolerable_wind)
# Temperature is in °C, Rain in mm/day, Wind in km/h

ACTIVITY_THRESHOLDS = {
    # 🌿 Nature & Leisure
    "walking / strolling": {"T2M": (5, 30), "PRECTOTCORR": (0, 3), "WS10M": (0, 25)},
    "picnicking": {"T2M": (18, 28), "PRECTOTCORR": (0, 0.5), "WS10M": (0, 15)},
    "birdwatching": {"T2M": (10, 25), "PRECTOTCORR": (0, 2), "WS10M": (0, 30)},
    "camping": {"T2M": (10, 25), "PRECTOTCORR": (0, 5), "WS10M": (0, 35)},
    "stargazing": {"T2M": (0, 20), "PRECTOTCORR": (0, 0.1), "WS10M": (0, 10)},

    # ⛰️ Land Sports & Fitness
    "hiking": {"T2M": (8, 25), "PRECTOTCORR": (0, 5), "WS10M": (0, 40)},
    "jogging / running": {"T2M": (5, 20), "PRECTOTCORR": (0, 5), "WS10M": (0, 30)},
    "cycling": {"T2M": (10, 30), "PRECTOTCORR": (0, 3), "WS10M": (0, 25)},
    "rock climbing / bouldering": {"T2M": (15, 25), "PRECTOTCORR": (0, 0.5), "WS10M": (0, 20)},

    # ⚽ Field & Team Sports
    "football / soccer": {"T2M": (10, 28), "PRECTOTCORR": (0, 5), "WS10M": (0, 30)},
    "volleyball / beach volleyball": {"T2M": (20, 35), "PRECTOTCORR": (0, 0.1), "WS10M": (0, 20)},
    "tennis / pickleball": {"T2M": (15, 30), "PRECTOTCORR": (0, 1), "WS10M": (0, 25)},
    "ultimate frisbee": {"T2M": (10, 30), "PRECTOTCORR": (0, 3), "WS10M": (0, 15)}, # Wind is critical here

    # 💧 Water Activities
    "swimming (lake, sea, river, pool)": {"T2M": (25, 35), "PRECTOTCORR": (0, 2), "WS10M": (0, 20)}, # Assumes sun/warmth needed
    "surfing / bodyboarding": {"T2M": (18, 30), "PRECTOTCORR": (0, 5), "WS10M": (10, 30)}, # Needs some wind for waves

    # ❄️ Winter & Snow (Requires Snow Depth variable, which needs a secondary API)
    # Since POWER doesn't have snow depth, we'll give a placeholder rule based on T2M/Rain
    "skiing / snowboarding": {"T2M": (-10, 0), "PRECTOTCORR": (0, 10), "WS10M": (0, 50)},

    # 🚀 Adventure & Extreme
    "paragliding / hang gliding": {"T2M": (10, 30), "PRECTOTCORR": (0, 0.5), "WS10M": (15, 35)}, # Needs specific, steady wind
    "ziplining": {"T2M": (10, 30), "PRECTOTCORR": (0, 1), "WS10M": (0, 40)},

    # 🕹️ Outdoor Games & Fun
    "kite flying": {"T2M": (10, 30), "PRECTOTCORR": (0, 1), "WS10M": (15, 45)}, # Requires wind
    "archery": {"T2M": (10, 30), "PRECTOTCORR": (0, 3), "WS10M": (0, 20)}, # Low wind preferred
}