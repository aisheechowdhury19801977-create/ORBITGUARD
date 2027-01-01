import requests
import time
import logging
import json
from datetime import datetime, timezone
from pathlib import Path

from app.database import supabase

CELESTRAK_URL = "https://celestrak.org/NORAD/elements/gp.php"

logger = logging.getLogger(__name__)

CACHE_DIR = Path(__file__).resolve().parent / "cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)


def get_cache_path(group, format):
    return CACHE_DIR / f"{group}_{format}.json"


def save_local_cache(data, group, format):
    path = get_cache_path(group, format)
    try:
        with open(path, "w", encoding="utf-8") as file:
            json.dump({
                "saved_at": time.time(),
                "data": data
            }, file)
    except OSError as error:
        logger.warning("Could not save local satellite cache: %s", error)


def load_local_cache(group, format):
    path = get_cache_path(group, format)

    if not path.exists():
        return None

    try:
        with open(path, "r", encoding="utf-8") as file:
            cached = json.load(file)

        return {
            "data": cached["data"],
            "data_source": "local_file_cache",
            "cache_saved_at": cached["saved_at"],
            "is_cached": True
        }
    except (OSError, ValueError, KeyError) as error:
        logger.warning("Could not read local satellite cache: %s", error)
        return None


def save_supabase_cache(data, group, format):
    cache_key = f"{group}:{format}"
    fetched_at = datetime.now(timezone.utc).isoformat()

    try:
        supabase.table("satellite_data_cache").upsert(
            {
                "cache_key": cache_key,
                "data": data,
                "data_source": "celestrak",
                "fetched_at": fetched_at,
                "updated_at": fetched_at
            },
            on_conflict="cache_key"
        ).execute()
        return True
    except Exception as error:
        logger.warning("Could not save satellite data to Supabase cache: %s", error)
        return False


def load_supabase_cache(group, format):
    cache_key = f"{group}:{format}"

    try:
        result = (
            supabase.table("satellite_data_cache")
            .select("data, data_source, fetched_at, updated_at")
            .eq("cache_key", cache_key)
            .limit(1)
            .execute()
        )

        if not result.data:
            return None

        cached = result.data[0]
        return {
            "data": cached["data"],
            "data_source": "supabase_cache",
            "original_data_source": cached.get("data_source", "celestrak"),
            "cache_saved_at": cached.get("fetched_at"),
            "cache_updated_at": cached.get("updated_at"),
            "is_cached": True
        }
    except Exception as error:
        logger.warning("Could not read satellite data from Supabase cache: %s", error)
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

            save_local_cache(data, group, format)
            save_supabase_cache(data, group, format)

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

    # Supabase is shared by Render and the local development environment.
    cached_data = load_supabase_cache(group, format)
    if cached_data:
        return cached_data

    # Keep the local file cache as a final fallback.
    cached_data = load_local_cache(group, format)
    if cached_data:
        return cached_data

    return {
        "error": "CelesTrak is currently unavailable.",
        "details": "Live retrieval failed and no Supabase or local cache exists.",
        "data_available": False
    }
