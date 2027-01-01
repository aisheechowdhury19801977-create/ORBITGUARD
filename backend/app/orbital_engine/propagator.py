from sgp4.api import Satrec, jday
from datetime import datetime, timezone


def propagate_satellite(tle_line1, tle_line2, target_time=None):
    satellite = Satrec.twoline2rv(tle_line1, tle_line2)

    if target_time is None:
        target_time = datetime.now(timezone.utc)

    if target_time.tzinfo is None:
        raise ValueError("target_time must be timezone-aware")

    target_time = target_time.astimezone(timezone.utc)

    jd, fr = jday(
        target_time.year,
        target_time.month,
        target_time.day,
        target_time.hour,
        target_time.minute,
        target_time.second + target_time.microsecond / 1_000_000
    )

    error, position, velocity = satellite.sgp4(jd, fr)

    if error != 0:
        return {"error": f"SGP4 propagation error: {error}"}

    return {
        "timestamp": target_time.isoformat(),
        "position_km": list(position),
        "velocity_km_s": list(velocity)
    }