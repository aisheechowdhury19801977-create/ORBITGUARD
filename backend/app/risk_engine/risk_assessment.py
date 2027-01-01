def assess_risk(separation_km, relative_velocity_km_s):
    """
    Basic prototype risk screening.
    These thresholds are illustrative, not operational collision criteria.
    """

    if separation_km < 1:
        risk = "CRITICAL"
        reason = "Extremely close predicted separation."

    elif separation_km < 5:
        risk = "HIGH"
        reason = "Very close predicted separation."

    elif separation_km < 10:
        risk = "MEDIUM"
        reason = "Moderate proximity detected."

    else:
        risk = "LOW"
        reason = "No close approach detected by this screening rule."

    return {
        "risk_level": risk,
        "separation_km": float(separation_km),
        "relative_velocity_km_s": float(relative_velocity_km_s),
        "reason": reason,
        "assessment_type": "Prototype screening"
    }