
import requests
import time
import logging
import json
import os
from pathlib import Path

CELESTRAK_URL = "https://celestrak.org/NORAD/elements/gp.php"

logger = logging.getLogger(__name__)

CACHE_DIR = Path(__file__).resolve().parent / "cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)


def get_cache_path(group, format):
    return CACHE_DIR / f"{group}_{format}.json"


def save_cache(data, group, format):
    path = get_cache_path(group, format)
    try:
        with open(path, "w", encoding="utf-8") as file:
            json.dump({
                "saved_at": time.time(),
                "data": data
            }, file)
    except OSError as error:
        logger.warning("Could not save satellite cache: %s", error)


def load_cache(group, format):
    path = get_cache_path(group, format)

    if not path.exists():
        return None

    try:
        with open(path, "r", encoding="utf-8") as file:
            cached = json.load(file)

        return {
            "data": cached["data"],
            "data_source": "persistent_cache",
            "cache_saved_at": cached["saved_at"],
            "is_cached": True
        }
    except (OSError, ValueError, KeyError) as error:
        logger.warning("Could not read satellite cache: %s", error)
        return None


def get_satellite_data(group="stations", format="json"):
    params = {
        "GROUP": group,
        "FORMAT": format
    }

    for attempt in range(3):
        try:
            response = requests.get(
                CELESTRAK_URL,
                params=params,
                headers={"User-Agent": "ORBITGUARD/1.0"},
                timeout=(10, 30)
            )
            response.raise_for_status()

            data = (
                response.json()
                if format == "json"
                else response.text
            )

            save_cache(data, group, format)

            return {
                "data": data,
                "data_source": "celestrak_live",
                "is_cached": False
            }

        except (requests.RequestException, ValueError) as error:
            logger.warning(
                "CelesTrak attempt %s failed: %s",
                attempt + 1,
                error
            )

            if attempt < 2:
                time.sleep(2 ** attempt)

    cached_data = load_cache(group, format)

    if cached_data:
        return cached_data

    return {
        "error": "CelesTrak is currently unavailable.",
        "details": "Live retrieval failed and no persistent cache exists.",
        "data_available": False
    }
