
from app.database import supabase


def save_encounter(encounter: dict):
    required_fields = [
        "satellite_1_norad_id",
        "satellite_2_norad_id",
        "encounter_time",
        "closest_separation_km",
        "relative_velocity_km_s",
        "risk_level"
    ]

    for field in required_fields:
        if field not in encounter:
            raise ValueError(f"Missing required field: {field}")

    result = (
        supabase
        .table("historical_encounters")
        .insert(encounter)
        .execute()
    )

    return result.data
