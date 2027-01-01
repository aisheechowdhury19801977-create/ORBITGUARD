
from app.collision_engine.encounter_detector import detect_encounters
from app.risk_engine.risk_assessment import assess_risk


def analyze_encounters(satellites, screening_distance_km=10.0):
    encounters = detect_encounters(
        satellites,
        screening_distance_km=screening_distance_km
    )

    analyzed = []

    for encounter in encounters:
        risk = assess_risk(
            encounter["minimum_separation_km"],
            encounter["relative_velocity_km_s"]
        )

        analyzed.append({
            **encounter,
            "risk_level": risk["risk_level"],
            "risk_reason": risk["reason"],
            "assessment_type": "linear_screening_only"
        })

    return analyzed
