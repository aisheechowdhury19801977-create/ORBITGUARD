def generate_alert(risk_result):
    risk_level = risk_result.get("risk_level", "UNKNOWN")
    separation = risk_result.get("separation_km", 0)
    velocity = risk_result.get("relative_velocity_km_s", 0)

    messages = {
        "LOW": "No significant close approach detected.",
        "MEDIUM": "Moderate proximity detected. Monitor the encounter.",
        "HIGH": "WARNING: Very close satellite approach predicted!",
        "CRITICAL": "CRITICAL ALERT: Extremely close approach predicted!"
    }

    return {
        "alert_level": risk_level,
        "message": messages.get(
            risk_level,
            "Risk assessment unavailable."
        ),
        "separation_km": separation,
        "relative_velocity_km_s": velocity,
        "status": "ALERT GENERATED"
    }