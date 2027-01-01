import requests
import time
import logging

CELESTRAK_URL = "https://celestrak.org/NORAD/elements/gp.php"

logger = logging.getLogger(__name__)

# Temporary in-memory cache
_satellite_cache = {}


def get_satellite_data(group="stations", format="json"):
    params = {
        "GROUP": group,
        "FORMAT": format
    }

    cache_key = f"{group}_{format}"

    for attempt in range(3):
        try:
            response = requests.get(
                CELESTRAK_URL,
                params=params,
                headers={
                    "User-Agent": "ORBITGUARD/1.0"
                },
                timeout=(10, 30)
            )

            response.raise_for_status()

            data = (
                response.json()
                if format == "json"
                else response.text
            )

            # Cache only successfully retrieved data
            _satellite_cache[cache_key] = data

            return data

        except requests.RequestException as error:
            logger.warning(
                "CelesTrak attempt %s failed: %s",
                attempt + 1,
                error
            )

            if attempt < 2:
                time.sleep(2 ** attempt)

    # Use previously retrieved data if available
    if cache_key in _satellite_cache:
        logger.warning("Returning cached satellite data.")
        return _satellite_cache[cache_key]

    return {
        "error": "CelesTrak is currently unavailable.",
        "details": "Satellite data could not be retrieved after 3 attempts.",
        "data_available": False
    }