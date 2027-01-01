
import itertools

from app.collision_engine.closest_approach import (
    calculate_separation,
    calculate_relative_velocity,
    calculate_tca
)


def detect_encounters(satellites, screening_distance_km=10.0):
    encounters = []

    for sat1, sat2 in itertools.combinations(satellites, 2):

        separation = calculate_separation(
            sat1["position_km"],
            sat2["position_km"]
        )

        relative_velocity = calculate_relative_velocity(
            sat1["velocity_km_s"],
            sat2["velocity_km_s"]
        )

        tca = calculate_tca(
            sat1["position_km"],
            sat2["position_km"],
            sat1["velocity_km_s"],
            sat2["velocity_km_s"]
        )

        if "error" in tca:
            continue

        if tca["is_future_event"] and (
            tca["minimum_separation_km"] <= screening_distance_km
        ):
            encounters.append({
                "satellite_1_norad_id": sat1["norad_id"],
                "satellite_1_name": sat1["name"],
                "satellite_2_norad_id": sat2["norad_id"],
                "satellite_2_name": sat2["name"],
                "encounter_time": sat1["timestamp"],
                "current_separation_km": separation["separation_km"],
                "minimum_separation_km": tca["minimum_separation_km"],
                "relative_velocity_km_s": relative_velocity[
                    "relative_velocity_km_s"
                ],
                "tca_seconds": tca["tca_seconds"],
                "assessment_type": "linear_screening_only"
            })

    return encounters
