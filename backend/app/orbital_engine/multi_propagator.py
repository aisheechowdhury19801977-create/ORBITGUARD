
from datetime import datetime, timezone

from app.data_collection.celestrak import get_satellite_data
from app.orbital_engine.propagator import propagate_satellite


def get_propagated_satellites(group="stations", target_time=None):
    if target_time is None:
        target_time = datetime.now(timezone.utc)

    if target_time.tzinfo is None:
        raise ValueError("target_time must be timezone-aware")

    data = get_satellite_data(group=group, format="tle")

    if not isinstance(data, str):
        raise ValueError(f"CelesTrak data unavailable: {data}")

    lines = data.splitlines()
    satellites = []

    for i in range(len(lines) - 2):
        name = lines[i].strip()
        line1 = lines[i + 1].strip()
        line2 = lines[i + 2].strip()

        if line1.startswith("1 ") and line2.startswith("2 "):
            result = propagate_satellite(
                line1,
                line2,
                target_time=target_time
            )

            if "error" not in result:
                satellites.append({
                    "name": name,
                    "norad_id": int(line1[2:7]),
                    "timestamp": result["timestamp"],
                    "position_km": result["position_km"],
                    "velocity_km_s": result["velocity_km_s"]
                })

    return satellites
